import '../../stylesheets/app.css'
import type { Project } from "../../Models"
import { ProjectContainer } from './Project'

//Get all the projects from the App
type ProjectsContainerProps = {
  projectList: Project[];
}

export const ProjectsContainer = ({ projectList }: ProjectsContainerProps) => {
  //Return the list of projects inside a container
  return projectList.map(
    (project) => {
      return <div className='container'>
        <ProjectContainer title={project.name} description={project.description} url={project.url} />
      </div>
    }
  )

}
