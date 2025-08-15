import style from './Presentation.module.css';

export default function PresentationImage({image,name}:ImageProps) {
  return (
    <div className={style.imageContainer}>
        <img src={image} alt="My image" className={style.presentationImage}/>
        <p>
            {name}
        </p>
    </div>
  )
}

interface ImageProps{
  image:string;
  name:string;
}