const StudentDetails = (StudentData) => {
return (
    <>
    <div className="border rounded">
        <div className="text-2x1">Student Detail </div>
        <p>
            <span className="font-bold">Name</span>
            <span>{StudentDetails.Name}</span>
        </p>
        <p>
            <span className="font-bold">Age</span>
            <span>{StudentDetails.Age}</span>
        </p>


    </div>
    </>
);
};
export default StudentDetails;