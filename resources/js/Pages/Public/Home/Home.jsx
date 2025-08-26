import PublicLayout from "@/Layouts/PublicLayout";
import React from "react";
import Hero from "./Hero";
import About from "./About";
import Service from "./Service";
import Stack from "./Stack";
import { Head } from "@inertiajs/react";
import Featured from "./Featured";
import Projects from "./Projects";
import Contact from "./Contact";

export default function Home({featureWorks,projects}) {
    return (
        <PublicLayout>
            <Head>
                <title>
                    Md. Rashedul Islam - Full Stack Developer | Laravel,
                    React.js, .NET and Next.js
                </title>
                <meta
                    name="description"
                    content="Full Stack Developer specializing in Laravel, React.js, Next.js, and Inertia.js. Expert in building secure, scalable web applications with modern technologies."
                />
                <meta name="author" content="Md. Rashedul Islam" />
                <meta
                    name="keywords"
                    content="Full Stack Developer, Laravel, React.js, Next.js, Inertia.js, PHP, JavaScript, Web Development, Bangladesh"
                />

                <meta
                    property="og:title"
                    content="Md. Rashedul Islam - Full Stack Developer Portfolio"
                />
                <meta
                    property="og:description"
                    content="Full Stack Developer specializing in Laravel, React.js, Next.js, and Inertia.js. Building secure, scalable web applications."
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:image"
                    content="/myimage1.jpg"
                />

                
                <meta
                    name="twitter:image"
                    content="/myimage1.jpg"
                />
            </Head>
            <Hero />
            <About />
            <Service />
            <Stack />
            <Featured featureWorks={featureWorks}/>
            <Projects projects={projects}/>
            <Contact />
        </PublicLayout>
    );
}
