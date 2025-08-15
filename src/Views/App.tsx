import type { Project } from "../Models";
import Line from "./Components/BlackLine";
import PresentationImage from "./Components/Presentation";
import { ProjectsContainer } from "./Components/ProjectsContainer";
import School from "./Components/School";

type AppProps = {
  projects: Project[];
}

export const App = ({projects}:AppProps) =>{
  return (
    <div className="app-container">
      <PresentationImage
        image='/presentation-image.jpg'
        name='Juan Alejandro Santos Martínez.'
      />
      <Line/>
      <div className="container">
        <School school={"Primaria"} schoolName={"Dr. Rigoberto"} duration={6} />
        <School school={"Secundaria"} schoolName={"EST. 02"} duration={3} />
        <School school={"Preparatoria"} schoolName={"COBAES 05"} duration={3} />
        <School school={"Universidad"} schoolName={"ITLM"} duration={3} />
      </div>
      <Line/>
      <div className="container">
        <ProjectsContainer projectList={projects}/>
      </div>
    </div>
  )
}

