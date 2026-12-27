import { PortfolioPage } from '@/components/portfolio/portfolio-page'
import { cms } from '@/lib/cms'

export default async function Home() {
  const projects = await cms.getEntries('projects')
  return <PortfolioPage projects={projects.filter((project) => project.data.status === 'published')} />
}
