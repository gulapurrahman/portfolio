// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/prism";

const aboutMeText = `/** 
 * About Me:
 * Web developer with a B.Sc. in Computer Science & Engineering
 * and around two years of hands-on experience building responsive,
 * data-driven web applications across the MERN stack.
 *
 * Experienced delivering production sites for an agency
 * and freelance clients, from UI development to REST API
 * and database work.
 *
 * Comfortable owning features end to end and shipping clean,
 * maintainable code on real-world deadlines.
 **/`;


const AboutMe = () => {
    const [isDownloading, setIsDownloading] = useState(false);

    const downloadCV = () => {
        setIsDownloading(true);
        const link = document.createElement("a");
        link.href = "/Resume.pdf";
        link.setAttribute("download", "Gulapur_Rahman_CV.pdf");
        document.body.appendChild(link);
        link.click();
        setTimeout(() => setIsDownloading(false), 2000);
    };

    return (
        <motion.div
            className="col-span-4 xl:col-span-2 flex flex-col border-t md:border-t-0 md:border-l border-slate-700"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
        >
            <SyntaxHighlighter
                language="javascript"
                style={nightOwl}
                showLineNumbers={window.innerWidth > 640}
                customStyle={{
                    margin: 0,
                    padding: "1rem",
                    background: "transparent",
                    whiteSpace: "pre-wrap", wordBreak: "break-all"
                }}
                codeTagProps={{
                    style: {
                        whiteSpace: "pre-wrap", wordBreak: "break-all"
                    },
                }}
            >
                {aboutMeText}
            </SyntaxHighlighter>
            <div className="py-4 px-16 flex justify-start">
                <motion.button
                    className="bg-teal-600 text-white w-fit py-2 px-8 rounded shadow-lg hover:bg-teal-700 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={isDownloading}
                    onClick={downloadCV}
                >
                    {isDownloading ? "Downloading..." : "Download CV"}
                </motion.button>
            </div>
        </motion.div>
    );
};

export default AboutMe;
