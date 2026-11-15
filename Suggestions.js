const containerq =  document.querySelector('.suggestion')
console.log(containerq);

async function GetUserSuggestionss(){
 const resGetUserSuggestionss = await  axios.get(`${BACKEND_LOCAL_URL}GetUserSuggestions`, {
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
    },
   
}); 
const container =  document.querySelector('.suggestion')

const user_idNow = resGetUserSuggestionss.data.currentUserId

/* console.log(resGetUserSuggestionss); */
resGetUserSuggestionss.data.Users_Bettwen.forEach(element => {
/* console.log(element); */
const  ContainerDiv = document.createElement('div')
let ButtonSendInv;
if(element.requset.length) {
  const receiver = element.requset[0].receiver
const sender = element.requset[0].sender
const person_who_sent_the_request =  element.requset[0]._id
 if(user_idNow === receiver) {
   ButtonSendInv = `
     <button id="user-plus" onclick="AccptedRequestFrineds('${person_who_sent_the_request}')">قبول <i class="fa-solid fa-check" ></i></button>
     <button>رفض<i class="fa-solid fa-xmark"></i></button>
  `
 }else if(user_idNow === sender) {
    ButtonSendInv = `
    <button id="user-plus">تم ارسال الطلب</button>
    `

 }

}else{
ButtonSendInv =`
<button id="user-plus" onclick = "SendInvition('${element.request2._id}' , this)">اضافة صديق<i class="fa-solid fa-user-plus"></i></button>`

} 
/* console.log(element.requset); */

   
    ContainerDiv.classList.add('SuggestionBox1')
   ContainerDiv.innerHTML = `
                 
                            <img src="${BACKEND_LOCAL_URL}uploads/${element.request2.avatar}" alt="">
                            <div class="UsernameSuggetion">
                               <h2>${element.request2.name}</h2>
                                <h3>5 أصدقاء</h3>
                                <h3>مشتركين</h3>
                            </div>
                            ${ButtonSendInv}
            
                
   `
  

    container.appendChild(ContainerDiv) 
      
    
});
}
GetUserSuggestionss()
