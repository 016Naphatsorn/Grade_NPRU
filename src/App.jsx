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
    <main className="mx-auto max-w-6xl px-6 sm:px-6 lg:px-8 m-5">
    
     <StudenNav />

<GradeHeader />

<TermSelect />

<GradeSummary />

<CourseList>
  <CourseCard />
    <ScoreCard />
    <ScoreBreakdown />
      <ScoreRow />
      <ScoreRow />
      <ScoreRow />

  <CourseCard />
    <ScoreCard />
    <ScoreBreakdown />
      <ScoreRow />
      <ScoreRow />
      <ScoreRow />

  <CourseCard />
    <ScoreCard />
    <ScoreBreakdown />
      <ScoreRow />
      <ScoreRow />
      <ScoreRow />
</CourseList>
    
    </main>
  )
}

export default App
