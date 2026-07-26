function CardEsporte({ tituloNoticia, imagemNoticia }) {

    //const tituloNoticia = "Brasil x Itália na semifinal da Liga das Nações "
    //const imagemNoticia = "https://s2-ge.glbimg.com/BsJ7Vn49QjfQH6lwhhsUTfO8Cbg=/0x0:1280x853/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_bc8228b6673f488aa253bbcb03c80ec5/internal_photos/bs/2026/W/H/VzgiExTOSHtuobrkyM6A/brasilxjapao-vnl-4.jpg"

    return (
        <div className="card-noticia">
            <img src={imagemNoticia} alt={tituloNoticia}></img>
            <h2>{tituloNoticia}</h2>
        </div>
    )
}

export default CardEsporte
//Como usar o componente: <CardEsporte/>