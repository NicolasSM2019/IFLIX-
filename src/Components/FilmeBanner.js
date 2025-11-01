import './FilmeBanner.css'

function FilmeBanner ({filme}){

    return(
        <div className='Banner'>
            <img src={filme.fotoThumbnail} className="BannerImg" alt="BannerImg"/>
        </div>

    )

}

export default FilmeBanner;