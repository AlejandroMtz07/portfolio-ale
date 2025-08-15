import {App} from "../Views/App"
import {Project} from "../Models/Project"

export const AppController = ()=>{

    const projects = [
        new Project('Task Manager API','Simple task manager API','https://github.com/AlejandroMtz07/TaskManagerAPI'),
        new Project('Periodic Table API','Simple periodic table API','https://github.com/AlejandroMtz07/periodic-table'),
        new Project('Sherlock Solitaire','Card Game','https://github.com/AlejandroMtz07/SherlockSolitaire'),
        new Project('MichiCan','Web page for veterinary management','https://github.com/AlejandroMtz07/MichiCan')
    ]
    return <App projects={projects}/>;
}