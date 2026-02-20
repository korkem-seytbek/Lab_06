export interface Course {
    id:number;
    title:string;
    instructor: string;
    description: string;

}

export const courses: Course[]= [
    {id: 1, title:"Math",instructor:"Dr.Smith", description:"Basic math course" },
    {id: 2, title:"Physics",instructor:"Dr.Brown", description:"Physics fundamentals"},
    {id: 3, title: "Chemistry", instructor:"Dr.White", description:"Intro to chemisrty"},
    {id: 4, title: "Biology", instructor:"Dr. Green", description:"Biology basics"}
];
export function getCourseById(id:number): Course | undefined{
    return courses.find(c => c.id === id );
}