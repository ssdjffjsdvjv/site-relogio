function carregar() {
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours()
    msg.innerHTML = `Agora sao ${hora} horas.`

    if (hora >= 0 && hora < 12) {
        // dia
        img.src = 'manhã.webp'
    } else if (hora >= 12 && hora < 18){
        // tarde 
        img.src = 'tarde.webp'
    }else{
        // noite 
        img.src = ' noite.jpg'
    }
} 