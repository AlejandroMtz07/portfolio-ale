import style from './School.module.css'

export default function School({school,schoolName,duration}:TextProps) {
  return (
    <div className={style.school}>
      Estuve en la {school} {schoolName} por {duration} años
    </div>
  )
}

interface TextProps{
  school:string;
  schoolName:string;
  duration:number;
}
