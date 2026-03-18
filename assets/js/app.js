
const cl= console.log;

const postContainer=document.getElementById('postContainer')
const PostForm=document.getElementById('PostForm')
const title=document.getElementById('title')
const body=document.getElementById('body')
const userId=document.getElementById('userId')
const addpostBtn=document.getElementById('addpostBtn')
const updatepostBtn=document.getElementById('updatepostBtn')


function snakBar(msg,icon){
    Swal.fire({
        text:msg,
        icon:icon,
        timer:1500
    })
}


let BASE_URL="https://post-crud-fetch-use-firebase-default-rtdb.firebaseio.com/";

let POST_URL=`${BASE_URL}/posts.json`;



let postArr=[]

const createPostCard =(arr) =>{
    let result=""

    for(let i=arr.length -1; i>=0; i--){
        result +=`
        <div class="col-md-4 mb-4" id="${arr[i].id}">
                <div class="card mt-4">
                    <div class="card-header">
                        <h3>${arr[i].title}</h3>
                    </div>
                    <div class="card-body">
                        <p>${arr[i].body}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between ">
                        <button class="btn btn-primary btn-sm"onclick="onEdit(this)">Edit</button>
                        <button class="btn btn-danger btn-sm" onclick="onRemove(this">Remove</button>
                    </div>
                </div>

            </div> 
        `
    }
            postContainer.innerHTML=result;

}


fetchBlogs()
function fetchBlogs(){
    fetch(POST_URL)

    .then(res => res.json())
    
    .then(data => {
        let arr=[]

        for(let key in data){
            arr.push({
                ...data[key],
                id:key
            })
        }

        postArr=arr

        createPostCard(postArr)
    })

    .catch(err =>{
        cl(err)
    })
}



function onEdit(ele){
    let EDIT_ID=ele.closest('.col-md-4').id

    localStorage.setItem('EDIT_ID',EDIT_ID)

    let EDIT_URL=`${BASE_URL}/posts/${EDIT_ID}.json`;

    fetch(EDIT_URL)

    .then(res => res.json())

    .then(data=> {
        title.value  =data.title
        body.value =data.body
        userId.value=data.userId

        updatepostBtn.classList.remove('d-none')

        addpostBtn.classList.add('d-none')
        snakBar("Post EDIt successfull !!", "success")


    })

}


function OnUpdateBtn(){
    let UPDATE_ID=localStorage.getItem('EDIT_ID')

    let UPDATE_OBJ={
        title:title.value,
        body:body.value,
        userId:userId.value
    }

    let UPDATE_URL=`${BASE_URL}/posts/${UPDATE_ID}.json`

    fetch(UPDATE_URL,{
        method:"PATCH",

        body:JSON.stringify(UPDATE_OBJ),

        headers:{
            "Content-Type":"application/json"
        }
    })

    .then(res => res.json())

    .then(data =>{
        
        PostForm.reset()

        let col=document.getElementById(UPDATE_ID)

        let h3=col.querySelector('card-header h3')

        let p=col.querySelector('.card-body p')

        h3.innerText=UPDATE_OBJ.title

        p.innerText=UPDATE_OBJ.body

        updatepostBtn.classList.add('d-none')

        addpostBtn.classList.remove('d-none')
        snakBar("Post Updated successfull !!", "success")


    })
}




function onRemove(ele){
    Swal.fire({
        title:"Are You sure?",
        showCancelButton:true,
        confirmButtonText:"Remove"
    })

    .then(result => {
        if(result.isConfirmed){
            let REMOVE_ID=ele.closest('.col-md-4').id

            let REMOVE_URL=`${BASE_URL}/posts/${REMOVE_ID}.json`;

            fetch(REMOVE_URL,{
                method:"DELETE"
            })


            .then(res =>{
            ele.closest('.col-md-4').remove()

            snakBar("Post Removed successfull !!", "success")

            })


        }
    })
}


function onSubEve(eve){
    eve.preventDefault()
    // cl(eve)

    let new_OBJ={
        title:title.value,
        body:body.value,
        userId:userId.value
    }

    fetch(POST_URL, {
        method:"POST",
        body:JSON.stringify(new_OBJ),
        headers:{
            "Content-type":"application/json"
        }
    })

    .then(res => res.json())
    .then(data =>{
        let col =document.createElement('div')

        col.className="col-md-4";
        col.id=data.name;

        col.innerHTML=`
        <div class="card mt-4 h-100">
                    <div class="card-header">
                        <h3>${new_OBJ.title}</h3>
                    </div>
                    <div class="card-body">
                        <p>${new_OBJ.body}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between ">
                        <button class="btn btn-primary btn-sm" onclick="onEdit(this)">Edit</button>
                        <button class="btn btn-danger btn-sm"  onclick="onRemove(this)">Remove</button>
                    </div>
                </div>
        
        `
        postContainer.prepend(col)

        PostForm.reset()

        snakBar("Post created successfull !!", "success")
    })
}













PostForm.addEventListener("submit", onSubEve)
updatepostBtn.addEventListener("click",OnUpdateBtn)


