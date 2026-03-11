import { supabase } from "../supabase.js"

export async function login(){

 const username =
 document.getElementById("username").value

 const password =
 document.getElementById("password").value

 const { data, error } = await supabase
  .from("users")
  .select("*")
  .eq("username", username)
  .eq("password", password)

 if(error){
  console.log(error)
  alert("database error")
  return
 }

 if(!data || data.length === 0){
  alert("login gagal")
  return
 }

 localStorage.setItem(
  "user",
  JSON.stringify(data[0])
 )

 window.location="dashboard.html"

}