import { NextRequest, NextResponse } from 'next/server';
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
export const runtime='nodejs';
const questionBank:Record<string,{answer:number;explanation:string}>={
  'algebra-001':{answer:1,explanation:'Subtract 7 from both sides to get 3x = 15. Divide both sides by 3, so x = 5.'},
  'biology-001':{answer:2,explanation:'Mitochondria are the main site of aerobic cellular respiration, where usable energy is transferred into ATP.'},
  'english-001':{answer:1,explanation:'A semicolon can join two closely related independent clauses. Both sides can stand as complete sentences.'},
  'geography-001':{answer:1,explanation:'Climate describes long-term weather patterns, typically measured over several decades.'}
};
function adminReady(){
  if(getApps().length)return true;
  const raw=process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if(!raw)return false;
  try{initializeApp({credential:cert(JSON.parse(raw))});return true}catch{return false}
}
export async function POST(req:NextRequest){
  try{
    const body=await req.json();
    const questionId=String(body.questionId||'');const answerIndex=Number(body.answerIndex);const attemptId=String(body.attemptId||'');
    if(!/^[a-z0-9-]{1,80}$/.test(questionId)||!Number.isInteger(answerIndex)||! /^[a-f0-9-]{20,80}$/i.test(attemptId))return NextResponse.json({error:'Invalid submission.'},{status:400});
    const question=questionBank[questionId];if(!question)return NextResponse.json({error:'Unknown question.'},{status:404});
    const correct=question.answer===answerIndex;
    const authHeader=req.headers.get('authorization')||'';const token=authHeader.startsWith('Bearer ')?authHeader.slice(7):'';
    // The practice answer can be checked in demo mode, but anonymous sessions never receive server-side XP.
    if(!token)return NextResponse.json({correct,explanation:question.explanation,awarded:false});
    if(!adminReady())return NextResponse.json({correct,explanation:question.explanation,awarded:false,notice:'Firebase Admin is not configured, so XP was not synchronised.'});
    const decoded=await getAuth().verifyIdToken(token);const db=getFirestore();
    const userRef=db.collection('users').doc(decoded.uid);const attemptRef=userRef.collection('attempts').doc(attemptId);
    const result=await db.runTransaction(async tx=>{
      const [userSnap,attemptSnap]=await Promise.all([tx.get(userRef),tx.get(attemptRef)]);
      if(attemptSnap.exists)return {awarded:false,totalXP:Number(userSnap.data()?.totalXP||0),duplicate:true};
      if(!userSnap.exists)throw new Error('USER_PROFILE_MISSING');
      const userData=userSnap.data()||{};const today=new Date().toISOString().slice(0,10);
      const attemptCount=userData.dailyAttemptDate===today?Number(userData.dailyAttemptCount||0):0;if(attemptCount>=500)throw new Error('DAILY_ATTEMPT_LIMIT');
      const dailyXP=userData.dailyXPDate===today?Number(userData.dailyXP||0):0;const totalXP=Number(userData.totalXP||0);const award=correct&&dailyXP+20<=200?20:0;
      tx.create(attemptRef,{questionId,answerIndex,correct,awardedXP:award,createdAt:FieldValue.serverTimestamp()});
      tx.update(userRef,{totalXP:totalXP+award,dailyXPDate:today,dailyXP:dailyXP+award,dailyAttemptDate:today,dailyAttemptCount:attemptCount+1,updatedAt:FieldValue.serverTimestamp()});
      return {awarded:award>0,totalXP:totalXP+award,duplicate:false};
    });
    return NextResponse.json({correct,explanation:question.explanation,...result});
  }catch(error:any){
    if(error?.message==='USER_PROFILE_MISSING')return NextResponse.json({error:'Your learner profile is missing. Please sign out and sign in again.'},{status:409});
    if(error?.message==='DAILY_ATTEMPT_LIMIT')return NextResponse.json({error:'You have reached today’s practice submission limit.'},{status:429});
    if(error?.code?.startsWith?.('auth/'))return NextResponse.json({error:'Your session has expired. Please sign in again.'},{status:401});
    return NextResponse.json({error:'Unable to validate this answer right now.'},{status:500});
  }
}
