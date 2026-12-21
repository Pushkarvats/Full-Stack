import StudentDetails from "../components/StudentDetails"

const Home = () => {
    return (
        <>
        <div>This is Home Page</div>
        <StudentDetails Name="Pushkar" Age="24"/>
        <StudentDetails Name="Amit" Age="23"/>
        <StudentDetails Name="Ankit" Age="22"/>
        </>
    );
};
export default Home;