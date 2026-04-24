import { motion } from "framer-motion";

function Home() {
    return (
        <div className="container">
            <motion.h1
                className="main-title"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                Srivanth Bathula
            </motion.h1>

            {["About Me", "Career Objective", "Skills", "Contact"].map((title, i) => (
                <motion.section
                    key={title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.2 }}
                >
                    <h2>{title}</h2>

                    {title === "About Me" && (
                        <p>
                            I’ve always been passionate about computers and technology. From a young age, I enjoyed playing Video games and exploring how systems work, which gradually developed into a strong interest in programming and software development. I am currently a 3rd-year B.Tech CSE student at Mahindra University, where I’ve built a foundation in multiple programming languages and technologies while working on practical projects. My primary areas of interest include Web Development and Artificial Intelligence/Machine Learning. I am also interested in game development and aim to explore creating interactive digital experiences in the future. Currently, I am working on an application that tracks E-sports tournament scores with real-time updates and notifications, similar to platforms used for traditional sports.
                        </p>
                    )}

                    {title === "Career Objective" && (
                        <p>
                            I am looking for an opportunity where I can gain practical exposure to real-world development environments and understand how professional teams collaborate and build software. My goal is to strengthen my technical foundation while learning industry practices such as clean coding, version control, and effective problem-solving. I am open to opportunities in Web Development, AI/ML, or any role that allows me to learn, contribute, and grow as a developer. I am particularly interested in working on meaningful projects that challenge me and help me continuously improve both my technical and analytical skills.
                        </p>
                    )}

                    {title === "Skills" && (
                        <ul>
                            <li>JavaScript, Java, Python, SQL</li>
                            <li>HTML, CSS</li>
                            <li>MySQL, Apache Tomcat</li>
                            <li>Video Editing (DaVinci Resolve)</li>
                        </ul>
                    )}

                    {title === "Contact" && (
                        <>
                            <p>Email: sherlockholmes4125@gmail.com</p>
                            <p>Phone: +91 7702523800</p>
                        </>
                    )}
                </motion.section>
            ))}
        </div>
    );
}

export default Home;