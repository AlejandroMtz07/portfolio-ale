import style from './Project.module.css'

type ProjectProps = {
    title:string;
    description:string;
    url:string;
}

export const ProjectContainer = ({title,description,url}:ProjectProps) =>{
  return (
    <div className={style.project}>
        <strong>Name: </strong>{title}<br/>
        <strong>Duration: </strong>{description}<br/>
        <br/><a href={url}>See project</a>
    </div>
  )
}


