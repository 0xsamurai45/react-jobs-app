// /** Components: It is a reuseable piece of code can that be used to make elements on a page
//  * They can be broken down into smaller ones called compositions
//  * They can be either classNamees or functions
//  * 
//  * State: represents the data that a component manages internally
//  * 
//  * Hooks: Allow is to use state and other react feautures within functional components
//  * useState, useEffect
//  * 
//  * JSX(JavaScript Syntax Extension): An Html-like syntax within JavaScript
//  */

// // import React from 'react'


// // const App = () => {
// //   return (
// //     <>
// //     <div classNameName='text-3xl font-bold text-blue-500'>Appp</div>
// //     <p style ={{color: "red", fontSize: "24px"}}>Hii</p> //For inline style
// //     </>
// //   )
// // }

// // export default App

// //React returns JSX, you can only return a single element
// //we use fragment, an empty html tag
// //A list should have a unique key prop
// //You can only return one line expressions

// import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from "react-router-dom"
// import MainLayout from "./layouts/MainLayout";
// import HomePage from "./Pages/HomePage";
// import JobsPage from "./Pages/JobsPage";
// import NotFoundPage from "./Pages/NotFoundPage";
// import JobPage, {jobLoader} from "./Pages/JobPage";
// import AddJobPage from "./Pages/AddJobPage";
// import EditJobPage from "./Pages/EditJobPage";
// import jobsData from "./jobs.json"
// import { useState } from "react";

// const addJob = async (newJob) => {
//   // Add new Job
//     const res = await fetch("/api/jobs", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json", 
//       },
//       body: JSON.stringify(newJob),
//     });
//     return;
// };

// // Delete Job
// const deleteJob = async (id) => {
//  const res = await fetch(`/api/jobs/${id}`, {
//       method: "DELETE",
//         });
//     return;
// };

// //Update Job
// const updateJob = async (job) => {
//   const res = await fetch(`/api/jobs/${job.id}`, {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json", 
//       },
//       body: JSON.stringify(job),
//     });
//     return;
// }

// const router = createBrowserRouter( 
//   createRoutesFromElements(
//   <Route path= "/" element= {<MainLayout />}>
//     <Route index element= {<HomePage />}/>
//     <Route path="/jobs" element= {<JobsPage />}/>
//     <Route path="/add-job" element= {<AddJobPage addJobSubmit={addJob} />}/>
//     <Route 
//       path="/edit-job/:id" element= {<EditJobPage updateJobSubmit={updateJob}/>} 
//       loader={jobLoader}/>
//     <Route 
//       path="/jobs/:id" element= {<JobPage deleteJob={deleteJob} />} 
//       loader={jobLoader}/>
//     <Route path="*" element= {<NotFoundPage />}/>
//   </Route>
//   )
// );

// const App = () => {
//   return <RouterProvider router={router}/>;
// };

// export default App;

// // Two types of state; Component state(relates to a single component) and app level/Global state(relates to the entire app)


import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import { useState } from "react";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./Pages/HomePage";
import JobsPage from "./Pages/JobsPage";
import NotFoundPage from "./Pages/NotFoundPage";
import JobPage from "./Pages/JobPage";
import AddJobPage from "./Pages/AddJobPage";
import EditJobPage from "./Pages/EditJobPage";
import jobsData from "./jobs.json";

const App = () => {
  // Store jobs in state so changes update the UI immediately
  const [jobs, setJobs] = useState(jobsData.jobs);

  // Add new Job
  const addJob = (newJob) => {
    const jobWithId = { ...newJob, id: crypto.randomUUID() };
    setJobs([...jobs, jobWithId]);
  };

  // Delete Job
  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  // Update Job
  const updateJob = (updatedJob) => {
    setJobs(jobs.map((job) => (job.id === updatedJob.id ? updatedJob : job)));
  };

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage jobs={jobs} />} />
        <Route path="/jobs" element={<JobsPage jobs={jobs} />} />
        <Route path="/add-job" element={<AddJobPage addJobSubmit={addJob} />} />
        <Route
          path="/edit-job/:id"
          element={<EditJobPage jobs={jobs} updateJobSubmit={updateJob} />}
        />
        <Route
          path="/jobs/:id"
          element={<JobPage jobs={jobs} deleteJob={deleteJob} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    )
  );

  return <RouterProvider router={router} />;
};

export default App;