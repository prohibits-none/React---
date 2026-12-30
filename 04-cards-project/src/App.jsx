import Card from "./components/card.jsx";



const App = () => {

  
const jobs = [
    {
        brandLogo: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=200&h=200&fit=crop",
        companyName: "Google",
        datePosted: "2 days ago",
        post: "Frontend Developer",
        tag1: "Full Time",
        tag2: "Junior Level",
        pay: "$45 - $60 / hr",
        location: "Bengaluru, India"
    },
    {
        brandLogo: "https://images.unsplash.com/photo-1633412802994-5c058f151b66?w=200&h=200&fit=crop",
        companyName: "Microsoft",
        datePosted: "5 days ago",
        post: "Software Engineer",
        tag1: "Full Time",
        tag2: "Mid Level",
        pay: "$50 - $70 / hr",
        location: "Hyderabad, India"
    },
    {
        brandLogo: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=200&h=200&fit=crop",
        companyName: "Amazon",
        datePosted: "1 day ago",
        post: "Backend Developer",
        tag1: "Full Time",
        tag2: "Senior Level",
        pay: "$55 - $75 / hr",
        location: "Mumbai, India"
    },
    {
        brandLogo: "https://images.unsplash.com/photo-1621768216002-5ac171876625?w=200&h=200&fit=crop",
        companyName: "Apple",
        datePosted: "3 days ago",
        post: "UI/UX Designer",
        tag1: "Part Time",
        tag2: "Junior Level",
        pay: "$35 - $50 / hr",
        location: "Mumbai, India"
    },
    {
        brandLogo: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=200&h=200&fit=crop",
        companyName: "Adobe",
        datePosted: "4 days ago",
        post: "Product Designer",
        tag1: "Full Time",
        tag2: "Mid Level",
        pay: "$40 - $65 / hr",
        location: "Noida, India"
    },
    {
        brandLogo: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=200&h=200&fit=crop",
        companyName: "Meta",
        datePosted: "6 days ago",
        post: "React Developer",
        tag1: "Full Time",
        tag2: "Senior Level",
        pay: "$60 - $85 / hr",
        location: "Gurugram, India"
    },
    {
        brandLogo: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=200&h=200&fit=crop",
        companyName: "Netflix",
        datePosted: "2 days ago",
        post: "Video Editor",
        tag1: "Part Time",
        tag2: "Mid Level",
        pay: "$30 - $45 / hr",
        location: "Mumbai, India"
    },
    {
        brandLogo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=200&h=200&fit=crop",
        companyName: "IBM",
        datePosted: "7 days ago",
        post: "AI/ML Engineer",
        tag1: "Full Time",
        tag2: "Junior Level",
        pay: "$40 - $55 / hr",
        location: "Pune, India"
    },
    {
        brandLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=200&fit=crop",
        companyName: "Salesforce",
        datePosted: "3 days ago",
        post: "Cloud Developer",
        tag1: "Full Time",
        tag2: "Mid Level",
        pay: "$45 - $65 / hr",
        location: "Hyderabad, India"
    },
    {
        brandLogo: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&h=200&fit=crop",
        companyName: "NVIDIA",
        datePosted: "5 days ago",
        post: "Python Developer",
        tag1: "Full Time",
        tag2: "Senior Level",
        pay: "$55 - $80 / hr",
        location: "Bengaluru, India"
    }
];

  console.log(jobs)
  return (
    <div className='parent'>
      {jobs.map((card,index) => {
        return <div key={index}><Card post={card.post} t1={card.tag1} t2={card.tag2} location={card.location} pay={card.pay} date={card.datePosted} naam={card.companyName} url={card.brandLogo} /></div>
        
      })}
    </div>
  )
}

export default App