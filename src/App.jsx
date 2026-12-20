import './App.css';
import GradeHeader from './components/GradeHeader';
import GradeSummary from './components/GradeSummary';
import CourseList from './components/CourseList';
import CourseCard from './components/CourseCard';
import ScoreBreakdown from './components/ScoreBreakdown';
import ScoreRow from './components/ScoreRow';
import TermSelect from './components/TermSelect';
import ScoreCard from './components/ScoreCard';
import StudenNav from './components/StudentNav';


function App() {

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    
      <StudenNav />
      <GradeHeader />
      <TermSelect />
      <GradeSummary />
      <ScoreCard />
      <ScoreBreakdown />
      <ScoreRow />
      <ScoreRow />
      <ScoreRow />
      <ScoreCard />
     <ScoreBreakdown />
      <ScoreRow />
      <ScoreRow />
      <ScoreRow />
      <ScoreCard />
    
    </main>
  )
}

export default App
