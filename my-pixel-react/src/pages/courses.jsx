import { useState } from "react";

const courses = [
  ["React.js","Development","Grade 10","42 students","Ms. Njoki","active","Learn component architecture and modern interfaces."],
  ["Applied Mathematics","Academic","Grades 9–11","96 students","Mr. Otieno","blue","Build strong analytical and problem-solving skills."],
  ["Computer Science","Technology","Grades 8–10","68 students","Ms. Jebet","purple","Explore programming, networks and digital systems."],
  ["Environmental Science","Science","Grade 8","54 students","Mr. Wekesa","green","Understand ecosystems and sustainability."],
  ["Creative Writing","Arts","Grades 10–11","38 students","Ms. Akinyi","orange","Develop storytelling and communication skills."],
  ["Business Studies","Academic","Grade 11","45 students","Mr. Kamau","violet","Learn entrepreneurship and financial literacy."]
];

function Courses() {
  const [filter,setFilter] = useState("All");
  const visible = filter === "All" ? courses : courses.filter(course => course[1] === filter);

  return (
    <>
      <div className="page-heading"><div><p className="panel-kicker">ACADEMIC PROGRAMME</p><h2>Courses</h2></div><button className="primary-button">+ Create course</button></div>
      <section className="course-toolbar"><div className="filter-tabs">{["All","Academic","Development","Technology","Science","Arts"].map(item => <button key={item} className={filter === item ? "selected" : ""} onClick={() => setFilter(item)}>{item}</button>)}</div><select aria-label="Sort courses"><option>Recently added</option><option>Name A–Z</option><option>Most students</option></select></section>
      <section className="course-grid">
        {visible.map(([title,category,grade,students,teacher,tone,description]) => (
          <article className="course-card" key={title}><div className={`course-cover ${tone}`}><span>{category}</span><div className="course-pattern">{title === "React.js" ? "&lt;/&gt;" : grade}</div></div><div className="course-body"><div className="course-title"><h3>{title}</h3><button aria-label="Course options">•••</button></div><p>{description}</p><div className="course-meta"><span>◎ {students}</span><span>▣ {grade}</span></div><div className="course-footer"><div className="avatar small">{teacher.split(" ").map(x=>x[0]).join("")}</div><span>{teacher}</span><button>Open</button></div></div></article>
        ))}
      </section>
    </>
  );
}

export default Courses;
