import { useGetNotes } from "./use-notes";






export default function Dashboard() { 
  const {} = useGetNotes()
  return <div className="main">
    <h1 className="text">Welcome to the Dashboard!</h1>
  </div>;
}
