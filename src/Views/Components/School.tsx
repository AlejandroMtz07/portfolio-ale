import '../../stylesheets/app.css'

export default function School(props:TextProps) {
  return (
    <div className='school'>
      Estuve en la {props.school} {props.schoolName} por {props.duration} años
    </div>
  )
}

interface TextProps{
  school:string;
  schoolName:string;
  duration:number;
}
