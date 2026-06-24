let posts = JSON.parse(localStorage.getItem("posts")) || [];

function savePosts(){
localStorage.setItem(
"posts",
JSON.stringify(posts)
);
renderPosts();
}

function addPost(){

const title =
document.getElementById("title").value;

const content =
document.getElementById("content").value;

if(title==="" || content===""){
alert("Fill all fields");
return;
}

posts.push({
title,
content,
comments:[]
});

document.getElementById("title").value="";
document.getElementById("content").value="";

savePosts();
}

function addComment(postIndex){

let commentInput =
document.getElementById(
`comment-${postIndex}`
);

if(commentInput.value.trim()==="")
return;

posts[postIndex].comments.push(
commentInput.value
);

savePosts();
}

function deletePost(index){
posts.splice(index,1);
savePosts();
}

function renderPosts(){

const container =
document.getElementById("blogContainer");

container.innerHTML="";

posts.forEach((post,index)=>{

let commentsHTML="";

post.comments.forEach(comment=>{
commentsHTML += `
<div class="comment">
${comment}
</div>
`;
});

container.innerHTML += `
<div class="post">

<h2>${post.title}</h2>

<p>${post.content}</p>

<div class="comment-box">

<h4>Comments</h4>

${commentsHTML}

<input
type="text"
id="comment-${index}"
placeholder="Write a comment">

<button
onclick="addComment(${index})">
Add Comment
</button>

</div>

<button
class="delete-btn"
onclick="deletePost(${index})">
Delete Post
</button>

</div>
`;
});

}

renderPosts();