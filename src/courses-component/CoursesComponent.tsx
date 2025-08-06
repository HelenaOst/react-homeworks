import {coursesArray} from "../data/courses-list.ts";
import {CourseComponent} from "../course-component/СourseСomponent.tsx";

export const CoursesComponent = () => {
    return (
        <div>
            {
                coursesArray.map((course, index)=><CourseComponent key={index} course={course}/>

                )
            }
        </div>
    );
};