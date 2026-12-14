// import Navbar from "./components/Navbar";
import Hero from "../components/Hero";
import HomeCards from "../components/HomeCards";
import JobListings from "../components/JobListings";
import ViewAllJobs from "../components/ViewAllJobs";

const HomePage = ({ jobs }) => {
  return (
    <>
    <Hero />
    <HomeCards />
    <JobListings isHome={true} jobs={jobs}/>
    <ViewAllJobs />
    </>
  )
}

export default HomePage;