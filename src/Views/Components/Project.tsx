import '../../stylesheets/app.css'

type ProjectProps = {
    title:string;
    description:string;
    url:string;
}

export const ProjectContainer = ({title,description,url}:ProjectProps) =>{
  return (
    <div className='project'>
        <strong>Name:</strong>{title}<br/>
        <strong>Duration: </strong>{description}<br/>
        <a href={url}>Go ahead</a>
    </div>
  )
}


