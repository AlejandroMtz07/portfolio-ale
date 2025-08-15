import '../../stylesheets/app.css'

export default function PresentationImage(props:ImageProps) {
  return (
    <div className='image-container'>
        <img src={props.image} alt="My fakin image" className='presentation-image'/>
        <p>
            {props.name}
        </p>
    </div>
  )
}

interface ImageProps{
  image:string;
  name:string;
}