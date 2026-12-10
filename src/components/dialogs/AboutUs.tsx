import { IPopupProps } from "../types/Popup";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { navigationMenuTriggerStyle } from "../ui/navigation-menu";
import { Separator } from "../ui/separator";

interface AboutUsProps extends IPopupProps { }

// List of project tools I used.
const tools = [
    "GitHub",
    "VS Code",
    "React",
    "Vite",
    "TypeScript",
    "JavaScript",
    "Supabase",
    "Tailwind CSS",
    "Shadcn",
    "React Router",
    "React Leaflet",
    "Zustand",
];

// Dialog explaining the project and the tools I used to build it.
// Generative AI assisted with the styling on this card. 
const AboutUs = ({ name = "About Us" }: AboutUsProps) => {
    return (
        <Dialog>
            <DialogTrigger
                render={
                    <Button className={`${navigationMenuTriggerStyle()} w-full justify-center hover:text-primary`}>
                        {name}
                    </Button>
                } />
            <DialogContent className="grid max-h-[85vh] max-w-[calc(100%-2rem)] gap-0 overflow-y-auto p-0 sm:max-w-2xl">
                <DialogHeader className="border-b px-6 py-5">
                    <DialogTitle className="text-xl">{name}</DialogTitle>
                    <DialogDescription className="max-w-xl">
                        This website was created for COMP 4513 - Web III. It is a single-page application where
                        users can find galleries, artists, and paintings, manage favourites, and filter paintings.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-6 px-6 py-6 sm:grid-cols-[180px_minmax(0,1fr)]">
                    <section>
                        <h2 className="mb-3 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                            Project
                        </h2>
                        <dl className="space-y-3 text-sm">
                            <div>
                                <dt className="font-medium">Name</dt>
                                <dd className="text-muted-foreground">Art Dashboard</dd>
                            </div>
                            <div>
                                <dt className="font-medium">Created by</dt>
                                <dd className="text-muted-foreground">Andrew Krawiec</dd>
                            </div>
                            <div>
                                <dt className="font-medium">Course</dt>
                                <dd className="text-muted-foreground">COMP 4513 - Web III</dd>
                            </div>
                        </dl>
                    </section>
                    <Separator className="sm:hidden" />
                    <section>
                        <h2 className="mb-3 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                            Technology
                        </h2>
                        {/* List of tools used */}
                        <div className="flex flex-wrap gap-2">
                            {tools.map((tool) => (
                                <span key={tool} className="rounded-md border bg-muted/40 px-2.5 py-1.5 text-sm">
                                    {tool}
                                </span>
                            ))}
                        </div>
                        <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                            <div className="rounded-lg border p-3">
                                <dt className="font-medium">Frontend</dt>
                                <dd className="mt-1 text-muted-foreground">Firebase</dd>
                            </div>
                            <div className="rounded-lg border p-3">
                                <dt className="font-medium">Server API</dt>
                                <dd className="mt-1 text-muted-foreground">Render</dd>
                            </div>
                        </dl>
                    </section>
                </div>
                {/* Link to the github repository */}
                <DialogFooter className="-mx-0 -mb-0 flex-row justify-end">
                    <a className="inline-flex h-8 items-center rounded-lg border border-border bg-background px-2.5 text-sm font-medium transition-colors hover:bg-muted"
                        href="https://github.com/AndrewTries/COMP4513-Assignment2"
                        target="_blank"
                        rel="noopener noreferrer">
                        View Code Repository on GitHub
                    </a>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default AboutUs;