import StickyCtaButton from '../StickyCtaButton'

export default function StickyCtaButtonExample() {
  return (
    <div className="h-[200vh] relative">
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-4">Scroll down to see the sticky CTA button</h2>
        <p className="text-muted-foreground">Keep scrolling...</p>
      </div>
      <StickyCtaButton onClick={() => console.log('CTA clicked')} />
    </div>
  )
}
