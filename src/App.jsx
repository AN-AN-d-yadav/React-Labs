import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Body from './components/Body'
import CardPage from './components/CardPage'


function App() {

  const employees = [
  {
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    name: "Aarohi Deshmukh",
    description: "Senior Product Manager leading core platform roadmap and cross-functional launches."
  },
  {
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
    name: "Rohan Malhotra",
    description: "Principal Backend Engineer specializing in distributed systems, APIs, and cloud scalability."
  },
  {
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
    name: "Meera Nair",
    description: "Staff UI/UX Designer focused on design systems, accessibility, and intuitive web workflows."
  },
  {
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
    name: "Vikramaditya Rao",
    description: "Engineering Manager overseeing frontend architecture, performance, and developer tooling."
  },
  {
    image: "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?auto=format&fit=crop&w=800&q=80",
    name: "Ananya Chatterjee",
    description: "Data Scientist turning product telemetry and user behavior into actionable growth insights."
  },
  {
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    name: "Kabir Singhania",
    description: "DevOps & Infrastructure Lead managing CI/CD pipelines, Kubernetes clusters, and uptime."
  },
  {
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    name: "Divya Krishnan",
    description: "Customer Success Lead helping enterprise teams onboard smoothly and achieve measurable outcomes."
  },
  {
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    name: "Siddharth Joshi",
    description: "Full-Stack Developer building responsive interfaces and reliable microservices."
  },
  {
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
    name: "Nandini Kulkarni",
    description: "People & Culture Partner driving hiring, onboarding, and team growth initiatives."
  },
  {
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80",
    name: "Arjun Verma",
    description: "Security Engineer focused on application hardening, compliance, and threat monitoring."
  }
];

  return (
    <>
      <CardPage employees = {employees} />
    </>
  )
}

export default App


// props -> one directional ->  top to bottom