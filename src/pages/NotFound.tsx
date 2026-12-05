import { PageHero } from '../components/layout/Layout'
import { Button } from '../components/ui'

export default function NotFound() {
  return (
    <PageHero stage="horizon" eyebrow="Page not found" title="This path leads nowhere — yet." intro="Not every road goes where we expect. That, too, is something to accept.">
      <div className="mt-10 flex flex-wrap gap-4">
        <Button to="/">Return home</Button>
        <Button to="/discover" variant="ghost">Discover Stoicism</Button>
      </div>
    </PageHero>
  )
}
