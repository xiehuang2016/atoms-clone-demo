import Button from '../../components/ui/button'
import Container from '../../components/ui/container'

// 404 页面：避免未实现路由变成空白页。
function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] items-center py-16 md:py-24">
      <Container className="text-center">
        <h1 className="text-4xl font-medium text-text-primary md:text-5xl">Page not found</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-text-muted md:text-lg md:leading-8">
          This route is not part of the current demo scope.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button to="/" variant="secondary">
            Back home
          </Button>
          <Button to="/builder">Start building</Button>
        </div>
      </Container>
    </div>
  )
}

export default NotFoundPage
