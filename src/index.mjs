export function budget(files,maxBytes){
  if(!Number.isSafeInteger(maxBytes)||maxBytes<0)throw Error('budget');
  const size=files.reduce((sum,n)=>{
    if(!Number.isSafeInteger(n)||n<0)throw Error('size');
    return sum+n;
  },0);
  return {size,pass:size<=maxBytes,excess:Math.max(0,size-maxBytes)};
}
