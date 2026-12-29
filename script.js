function change(){
	var content=document.getElementById("main-heading");
	if(content.textContent=="Cloud Computing"){
		content.textContent="Web development";
		content.style.color="red";
	}
	else{
		content.textContent="Cloud Computing";
		content.style.color="plum";
	}
}
var b=document.getElementById("body");
var head=document.createElement("h1");
head.style.color="plum";
head.style.backgroundcolor="lavendar";
head.textContent="Cloud Computing";
head.id="main-heading";
head.style.borderstyle="solid";
head.style.borderRadius="10px";
head.style.borderColor="green";
head.style.padding="5px";
head.style.margin="50px";
head.style.fontFamily="calibri";
head.style.textAlign="Centre";
b.append(head);
var p = document.createElement("p");
p.textContent = "Welcome to JavaScript";
p.style.color = "blue";
p.style.fontSize = "20px";
b.append(p)
var btn=document.createElement("button");
btn.textContent="Explore's It";
btn.style.color="grey";
btn.style.textAlign="center";
btn.style.padding="5px";
btn.style.margin="5px";
btn.style.height="10vh";
btn.style.width="20vw";
btn.style.borderStyle="solid";
btn.style.borderRadius="15px";
btn.style.borderColor="black";
btn.onclick=change;
b.append(btn);
b.append(document.createElement("br"));
var anc=document.createElement("a");
anc.href="https://excalidraw.com/";
anc.textContent="let's try";
anc.style.margin="20px";
b.append(anc);
var im=document.createElement("img");
im.src="https://tse3.mm.bing.net/th/id/OIP.U_VJuupQohwnzXcKMztqWgHaEo?r=0&rs=1&pid=ImgDetMain&o=7&rm=3";
im.alt="Car image";
b.append(im)
