function CardEsporte({ imagemNoticia, tituloNoticia }) {
    // props

    // const tituloNoticia = "Ideb do ensino médio avança pouco e não bate meta"
    //  const imagemNoticia = "https://s2-g1.glbimg.com/qtlaxzWctbhFeTwvueotr0-rsNQ=/0x213:2048x1365/540x304/smart/filters:max_age(3600)/https://i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2022/U/u/3eaWL1SUm4AXETPfKPAg/sala-de-aula-vazia-carteiras-alunos-estudantes-escola-educacao-ensino-lousa-quadro-escola-municipal-dr.-aluizio-rosa-prata-bairro-residencial-rio-de-janeiro-12-08-2022-1.jpg"

    return (
        <div className="card-noticia">
            <img src={imagemNoticia} alt={tituloNoticia} />
            <h2>{tituloNoticia}</h2>
        </div>
    )
}

export default CardEsporte

// Como usar o componente: <CardEsporte />