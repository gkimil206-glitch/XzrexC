const st=document.getElementById("st"),dl=document.getElementById("dl");
fetch(URL_DB,{cache:"no-store"})
  .then(r=>{if(!r.ok)throw new Error();return r.json()})
  .then(u=>{
    if(typeof u==="string"&&u.startsWith("https://")){dl.href=u;dl.hidden=false;st.textContent=""}
    else st.textContent="Maaf, link belum diatur admin.";
  })
  .catch(()=>st.textContent="Gagal memuat link. Cek internet lalu muat ulang.");
