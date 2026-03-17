import { Route, Routes } from 'react-router'
import './App.css'
import "./fonts/Satoshi/Satoshi.woff"
import { Auth } from './components/Auth'
import { Home } from './components/Home'
import { Profile } from './components/Profile'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ProjectId } from './components/ProjectId'
import { ServiceId } from './components/ServiceId'
import { CreateProject } from './components/CreateProject'
import { Card } from './components/Card'
import { NavBar } from './components/NavBar'
import DottedGlowBackgroundDemo from './components/dotted-glow-background-demo'

function App() {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <Routes >
        <Route path='/' element={<Home />} />
        <Route path='/signin' element={<Auth />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/project/:projectId' element={<ProjectId />}/>
        <Route path='/service/:serviceId' element={<ServiceId />}/>
        <Route path='/create-project' element={<CreateProject />} />
        <Route path='/card' element={<Card title='Title' description='description' category='cat' status='open' />} />
        <Route path='/nav' element={<NavBar />} />
        <Route path='/dotted' element={<DottedGlowBackgroundDemo />} />
      </Routes>
    </QueryClientProvider>
  )
}

export default App
