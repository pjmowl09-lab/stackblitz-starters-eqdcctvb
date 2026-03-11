import { supabase } from "../supabase.js"

const user =
JSON.parse(localStorage.getItem("user"))

async function loadProfile(){

const { data } = await supabase
.from("users")
.select("*")
.eq("id", user.id)
.single()

document.getElementById("nama").innerText = data.nama || "-"
document.getElementById("tgl").innerText = data.tgl_lahir || "-"

if(data.foto){
document.getElementById("foto").src = data.foto
}

document.getElementById("editNama").value = data.nama || ""
document.getElementById("editTgl").value = data.tgl_lahir || ""
document.getElementById("editFoto").value = data.foto || ""

}

document
.getElementById("editBtn")
.onclick=function(){

document.getElementById("profileView").style.display="none"
document.getElementById("profileEdit").style.display="block"

}

document
.getElementById("saveProfile")
.onclick=async function(){

const nama = document.getElementById("editNama").value
const tgl = document.getElementById("editTgl").value
const foto = document.getElementById("editFoto").value

await supabase
.from("users")
.update({
nama:nama,
tgl_lahir:tgl,
foto:foto
})
.eq("id", user.id)

alert("profil tersimpan")

location.reload()

}

loadProfile()