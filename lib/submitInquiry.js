// TEMPORARY: abhi form sirf demo hai, data kahin save nahi hota.
// Firebase lagane ke baad sirf is file ko badalna hai.
export async function submitInquiry(data) {
  await new Promise((resolve) => setTimeout(resolve, 800));
  console.log("Inquiry (demo, not saved):", data);
  return true;
}