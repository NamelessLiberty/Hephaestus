import * as React from "react"
import { createRoot } from "react-dom/client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  AvatarBadge,
  AvatarFallback,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  CALENDAR_SYSTEMS,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  DataTable,
  Dialog,
  DialogCancel,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DragLift,
  DragLiftGroup,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
  Field,
  FieldLabel,
  Flag,
  Form,
  FormErrorSummary,
  FormFieldError,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Input,
  LanguageProvider,
  LanguageSelector,
  MultiSelectList,
  NUMBERING_SYSTEMS,
  NUMBER_FORMAT_STYLES,
  NativeSelect,
  NativeSelectOption,
  PasswordInput,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  RadialMenu,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SwipeActions,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ThemeProvider,
  ToastStack,
  ToastStackItem,
  Toggle,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  formatHephaestusDate,
  formatHephaestusNumber,
  getLocaleDirection,
  useHephaestusI18n,
} from "../../src"
import type { CalendarSystemId, NumberFormatStyle, NumberingSystemId } from "../../src"
import { IconArchive, IconHome, IconSettings, IconStar, IconTrash } from "../../src/icons"

const MIN_USERNAME_LENGTH = 3
const DEFAULT_TABLE_ROWS = 4
const DEFAULT_OPTION_COUNT = 6

const SAMPLE_ROLES = ["Architect", "Compiler Lead", "Researcher", "Director", "Designer", "Security Engineer"] as const
const SAMPLE_NAMES = ["Ada Lovelace", "Grace Hopper", "Alan Turing", "Margaret Hamilton", "Donald Knuth", "Barbara Liskov", "Linus Torvalds", "Radia Perlman", "Tim Berners-Lee", "Frances Allen"] as const

function seededRandom(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 0xffffffff
  }
}

interface DemoRow extends Record<string, unknown> {
  id: string
  name: string
  role: string
  score: number
}

function buildRows(count: number, seed: number): DemoRow[] {
  const rand = seededRandom(seed)
  if (count <= DEFAULT_TABLE_ROWS) {
    return [
      { id: "r1", name: "Ada Lovelace", role: "Architect", score: 98 },
      { id: "r2", name: "Grace Hopper", role: "Compiler Lead", score: 95 },
      { id: "r3", name: "Alan Turing", role: "Researcher", score: 99 },
      { id: "r4", name: "Margaret Hamilton", role: "Director", score: 97 },
    ]
  }
  return Array.from({ length: count }, (_, idx) => ({
    id: `r${idx + 1}`,
    name: `${SAMPLE_NAMES[idx % SAMPLE_NAMES.length]} #${idx + 1}`,
    role: SAMPLE_ROLES[Math.floor(rand() * SAMPLE_ROLES.length)] ?? "Engineer",
    score: Math.floor(rand() * 100) + 1,
  }))
}

function buildOptions(count: number, seed: number) {
  const rand = seededRandom(seed + 17)
  if (count <= DEFAULT_OPTION_COUNT) {
    return [
      { value: "alpha", label: "Design Tokens" },
      { value: "beta", label: "Frost Overlays" },
      { value: "gamma", label: "Focus Trap" },
      { value: "delta", label: "RTL Layout" },
    ]
  }
  return Array.from({ length: count }, (_, idx) => ({
    value: `opt-${idx + 1}`,
    label: `Option ${idx + 1} — ${SAMPLE_ROLES[idx % SAMPLE_ROLES.length]}`,
    description: idx % 5 === 0 ? "Includes extended accessibility metadata for long wrapping tests" : undefined,
    disabled: rand() < 0.12,
  }))
}

const INTL_TEST_DATE = new Date(Date.UTC(2026, 11, 23, 12, 0, 0))

function IntlShowcaseSection() {
  const { locale, numberFormat, numberingSystem, calendarSystem, formatNumber, formatDate } = useHephaestusI18n()

  return (
    <section data-testid="intl-section" className="gap-6 md:grid-cols-2 grid grid-cols-1" aria-label="Intl formatting showcase">
      <Card>
        <CardHeader>
          <CardTitle>Intl Numbers &amp; Calendars</CardTitle>
          <CardDescription>
            {locale} · {numberFormat} · {numberingSystem} · {calendarSystem}
          </CardDescription>
        </CardHeader>
        <CardContent className="gap-3 text-xs flex flex-col">
          <div className="gap-2 grid grid-cols-2" data-testid="intl-formats">
            {NUMBER_FORMAT_STYLES.map((style) => (
              <div key={style} data-testid={`intl-format-${style}`}>
                <span className="text-muted-foreground">{style}: </span>
                <span className="font-medium">{formatNumber(style === "percent" ? 0.6425 : 12345.67, { style })}</span>
              </div>
            ))}
          </div>
          <div className="gap-1 flex flex-col" data-testid="intl-numbering">
            {NUMBERING_SYSTEMS.map((ns) => (
              <div key={ns.id} data-testid={`intl-nu-${ns.id}`}>
                <span className="text-muted-foreground">{ns.id}: </span>
                <span className="font-medium">{formatHephaestusNumber(12345, { locale, style: "decimal", numberingSystem: ns.id })}</span>
              </div>
            ))}
          </div>
          <div className="gap-1 flex flex-col" data-testid="intl-calendars">
            {CALENDAR_SYSTEMS.map((cal) => (
              <div key={cal.id} data-testid={`intl-ca-${cal.id}`}>
                <span className="text-muted-foreground">{cal.id}: </span>
                <span className="font-medium">{formatHephaestusDate(INTL_TEST_DATE, { locale, calendar: cal.id, numberingSystem, dateStyle: "medium" })}</span>
              </div>
            ))}
          </div>
          <div data-testid="intl-active-date" className="font-medium text-foreground">
            {formatDate(INTL_TEST_DATE, { dateStyle: "long" })}
          </div>
        </CardContent>
      </Card>
      <div className="flex items-start justify-center">
        <Calendar defaultMonth={new Date(2026, 11, 1)} data-testid="intl-calendar" />
      </div>
    </section>
  )
}

function HarnessApp() {
  const params = new URLSearchParams(window.location.search)
  const initialTheme = (params.get("theme") as "dark" | "light" | "amoled") || "dark"
  const initialLocale = params.get("locale") || "en"
  const explicitDir = params.get("dir") as "ltr" | "rtl" | null
  const numberFormat = (params.get("numberFormat") as NumberFormatStyle) || "decimal"
  const numberingSystem = (params.get("numberingSystem") as NumberingSystemId) || "latn"
  const calendarSystem = (params.get("calendar") as CalendarSystemId) || "gregory"
  const currency = params.get("currency") || "USD"
  const unit = params.get("unit") || "kilometer"
  const rowCount = Number(params.get("rows") || DEFAULT_TABLE_ROWS)
  const optionCount = Number(params.get("options") || DEFAULT_OPTION_COUNT)
  const tableState = params.get("tableState") || "ready"
  const seed = Number(params.get("seed") || 42)
  const asyncCheck = params.get("asyncValidation") === "1"

  const [theme, setTheme] = React.useState(initialTheme)
  const [locale, setLocale] = React.useState(initialLocale)
  const dir = explicitDir ?? getLocaleDirection(locale)
  const [radialOpen, setRadialOpen] = React.useState(false)
  const radialAnchorRef = React.useRef<HTMLButtonElement>(null)
  const [submittedEmail, setSubmittedEmail] = React.useState<string | null>(null)
  const [dragDropCount, setDragDropCount] = React.useState(0)
  const [lastSwipe, setLastSwipe] = React.useState("none")
  const [comboboxQuery, setComboboxQuery] = React.useState("")
  const [commandQuery, setCommandQuery] = React.useState("")

  const rows = React.useMemo(() => (tableState === "empty" ? [] : buildRows(rowCount, seed)), [rowCount, seed, tableState])
  const listOptions = React.useMemo(() => buildOptions(optionCount, seed), [optionCount, seed])
  const selectItems = React.useMemo(() => (optionCount <= DEFAULT_OPTION_COUNT ? ["Dark", "Light", "AMOLED"] : Array.from({ length: optionCount }, (_, i) => `Choice ${i + 1} (${SAMPLE_ROLES[i % SAMPLE_ROLES.length]})`)), [optionCount])
  const filteredCombobox = React.useMemo(() => selectItems.filter((item) => item.toLowerCase().includes(comboboxQuery.toLowerCase())), [selectItems, comboboxQuery])
  const filteredCommands = React.useMemo(() => selectItems.filter((item) => item.toLowerCase().includes(commandQuery.toLowerCase())), [selectItems, commandQuery])

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.dir = dir
    document.documentElement.lang = locale
  }, [theme, dir, locale])

  return (
    <ThemeProvider defaultTheme={theme} forcedTheme={theme}>
      <LanguageProvider locale={locale} dir={dir} numberFormat={numberFormat} numberingSystem={numberingSystem} calendarSystem={calendarSystem} currency={currency} unit={unit} syncDocumentDir>
        <TooltipProvider>
          <main className="max-w-6xl gap-8 p-4 sm:p-6 mx-auto flex w-full flex-col">
            <header className="gap-3 pb-4 flex flex-wrap items-center justify-between border-b border-(--border-subtle)">
              <div>
                <h1 className="type-heading font-semibold font-heading text-(--foreground)">Hephaestus Test Harness</h1>
                <p className="text-sm text-(--muted-foreground)">WCAG 2.1 AA · Frost · RTL · Lazy i18n · Fluid Physics</p>
              </div>
              <div className="gap-2 flex flex-wrap items-center">
                <Button size="s" variant={theme === "light" ? "primary" : "outline"} onClick={() => setTheme("light")}>
                  Light
                </Button>
                <Button size="s" variant={theme === "dark" ? "primary" : "outline"} onClick={() => setTheme("dark")}>
                  Dark
                </Button>
                <Button size="s" variant={theme === "amoled" ? "primary" : "outline"} onClick={() => setTheme("amoled")}>
                  AMOLED
                </Button>
                <LanguageSelector value={locale} onValueChange={setLocale} />
              </div>
            </header>

            {/* Navigation & Typography */}
            <section className="gap-4 flex flex-col" aria-label="Navigation showcase">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="#home">Home</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink href="#components">Components</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Audit</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>

              <div className="gap-3 flex flex-wrap items-center">
                <Button variant="primary">Primary Action</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="destructive">Delete</Button>
                <Button variant="outline" effect="frost">
                  Frost Button
                </Button>
                <Badge variant="primary">Primary</Badge>
                <Badge variant="positive">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="destructive">Error</Badge>
                <Avatar size="m">
                  <AvatarFallback>HL</AvatarFallback>
                  <AvatarBadge status="online" aria-label="Online" />
                </Avatar>
                <Toggle variant="outline">Bold</Toggle>
              </div>
            </section>

            {/* Overlays & Frost */}
            <section className="gap-3 flex flex-wrap items-center" aria-label="Overlays showcase">
              <Dialog>
                <DialogTrigger variant="outline" data-testid="open-dialog">
                  Open Dialog
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>System Settings</DialogTitle>
                    <DialogDescription>Adjust translucent material and accessibility preferences.</DialogDescription>
                  </DialogHeader>
                  <Input aria-label="Workspace name" placeholder="Workspace name" />
                  <DialogFooter>
                    <DialogCancel>Cancel</DialogCancel>
                    <Button variant="primary">Save</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Sheet>
                <SheetTrigger variant="outline" data-testid="open-sheet">
                  Open Sheet
                </SheetTrigger>
                <SheetContent side="right">
                  <SheetHeader>
                    <SheetTitle>Inspector</SheetTitle>
                    <SheetDescription>Inspect component properties and tokens.</SheetDescription>
                  </SheetHeader>
                </SheetContent>
              </Sheet>

              <Drawer>
                <DrawerTrigger
                  data-testid="open-drawer"
                  className="touch-target pressable h-8 px-3.5 text-sm font-medium inline-flex items-center justify-center rounded-(--radius-md) border border-(--border) bg-transparent text-(--foreground) hover:bg-(--accent)"
                >
                  Open Drawer
                </DrawerTrigger>
                <DrawerContent side="bottom">
                  <DrawerHeader>
                    <DrawerTitle>Quick Actions</DrawerTitle>
                    <DrawerDescription>Drag handle down to dismiss with momentum.</DrawerDescription>
                  </DrawerHeader>
                  <DrawerFooter>
                    <DrawerClose className="touch-target pressable h-8 px-3.5 text-sm font-medium inline-flex items-center justify-center rounded-(--radius-md) border border-(--border)">Done</DrawerClose>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>

              <Dropdown>
                <DropdownTrigger variant="outline" data-testid="open-dropdown">
                  Dropdown
                </DropdownTrigger>
                <DropdownContent>
                  <DropdownItem>Profile</DropdownItem>
                  <DropdownItem>Settings</DropdownItem>
                  <DropdownItem variant="destructive">Sign out</DropdownItem>
                </DropdownContent>
              </Dropdown>

              <Select>
                <SelectTrigger className="w-44" aria-label="Choose theme" data-testid="open-select">
                  <SelectValue placeholder="Choose theme" />
                </SelectTrigger>
                <SelectContent>
                  {selectItems.map((item) => (
                    <SelectItem key={item} value={item.toLowerCase().replace(/\s+/g, "-")}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Popover>
                <PopoverTrigger variant="outline" data-testid="open-popover">
                  Popover
                </PopoverTrigger>
                <PopoverContent>
                  <PopoverHeader>
                    <PopoverTitle>Material Info</PopoverTitle>
                    <PopoverDescription>Uses canonical frost glass surface.</PopoverDescription>
                  </PopoverHeader>
                </PopoverContent>
              </Popover>

              <Tooltip>
                <TooltipTrigger>
                  <span data-testid="tooltip-trigger" tabIndex={0} className="h-8 px-3 text-sm font-medium inline-flex items-center rounded-(--radius-md) border border-(--border)">
                    Hover Tooltip
                  </span>
                </TooltipTrigger>
                <TooltipContent>Frosted tooltip</TooltipContent>
              </Tooltip>

              <HoverCard>
                <HoverCardTrigger>
                  <button type="button" data-testid="hover-card-trigger" className="px-2 py-1 text-sm rounded-(--radius-sm) underline">
                    Hover Card
                  </button>
                </HoverCardTrigger>
                <HoverCardContent>Preview card details over frost glass.</HoverCardContent>
              </HoverCard>

              <ContextMenu>
                <ContextMenuTrigger tabIndex={0} data-testid="context-menu-trigger" className="px-3 py-2 text-sm rounded-(--radius-md) border border-(--border) bg-(--surface)">
                  Right-click me
                </ContextMenuTrigger>
                <ContextMenuContent>
                  <ContextMenuItem>Copy</ContextMenuItem>
                  <ContextMenuItem>Duplicate</ContextMenuItem>
                  <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
                </ContextMenuContent>
              </ContextMenu>

              <Button ref={radialAnchorRef} variant="outline" data-testid="open-radial" onClick={() => setRadialOpen((v) => !v)}>
                Radial Menu
              </Button>
              <RadialMenu
                open={radialOpen}
                onOpenChange={setRadialOpen}
                anchorRef={radialAnchorRef}
                items={[
                  { id: "home", label: "Home", icon: <IconHome className="size-4" /> },
                  { id: "star", label: "Favorite", icon: <IconStar className="size-4" /> },
                  { id: "settings", label: "Settings", icon: <IconSettings className="size-4" /> },
                ]}
              />
            </section>

            {/* Combobox & Command */}
            <section className="gap-6 md:grid-cols-2 grid grid-cols-1">
              <div className="gap-2 flex flex-col">
                <label htmlFor="demo-combobox" className="text-sm font-medium">
                  Combobox
                </label>
                <Combobox>
                  <ComboboxInput id="demo-combobox" showClear onChange={(e: React.ChangeEvent<HTMLInputElement>) => setComboboxQuery(e.target.value)} />
                  <ComboboxContent>
                    <ComboboxList>
                      {filteredCombobox.map((item) => (
                        <ComboboxItem key={item} value={item}>
                          {item}
                        </ComboboxItem>
                      ))}
                    </ComboboxList>
                    {filteredCombobox.length === 0 ? <ComboboxEmpty /> : null}
                  </ComboboxContent>
                </Combobox>
              </div>
              <Command className="h-48">
                <CommandInput aria-label="Search commands" onChange={(e) => setCommandQuery(e.target.value)} />
                <CommandList>
                  <CommandGroup heading="Suggestions">
                    {filteredCommands.map((item, idx) => (
                      <CommandItem key={item} selected={idx === 0}>
                        {item}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
                {filteredCommands.length === 0 ? <CommandEmpty /> : null}
              </Command>
            </section>

            {/* Form Validation */}
            <section className="gap-6 md:grid-cols-2 grid grid-cols-1">
              <Card>
                <CardHeader>
                  <CardTitle>Validated Form</CardTitle>
                  <CardDescription>Inline errors, summary alert, and focus-first-invalid.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Form
                    onValidSubmit={(fd) => setSubmittedEmail(String(fd.get("email") ?? ""))}
                    validators={{
                      username: async (v) => {
                        const val = String(v ?? "")
                        if (asyncCheck) await new Promise((r) => setTimeout(r, 20))
                        if (val.length < MIN_USERNAME_LENGTH) return "Username must be at least 3 characters"
                        if (val === "taken") return "Username is already taken"
                        return null
                      },
                    }}
                  >
                    <FormErrorSummary />
                    <Field>
                      <FieldLabel htmlFor="form-email">Email</FieldLabel>
                      <Input id="form-email" name="email" type="email" required placeholder="ada@example.com" />
                      <FormFieldError name="email" />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="form-username">Username</FieldLabel>
                      <Input id="form-username" name="username" required placeholder="ada" />
                      <FormFieldError name="username" />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="form-password">Password</FieldLabel>
                      <PasswordInput id="form-password" name="password" placeholder="••••••••" />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="form-role">Role</FieldLabel>
                      <NativeSelect id="form-role" name="role" defaultValue="eng">
                        <NativeSelectOption value="eng">Engineer</NativeSelectOption>
                        <NativeSelectOption value="des">Designer</NativeSelectOption>
                      </NativeSelect>
                    </Field>
                    <div className="gap-4 flex items-center">
                      <label className="gap-2 text-sm flex items-center">
                        <Checkbox aria-label="Accept terms" /> Accept terms
                      </label>
                      <label className="gap-2 text-sm flex items-center">
                        <Switch aria-label="Email updates" /> Updates
                      </label>
                    </div>
                    <RadioGroup defaultValue="fast" aria-label="Delivery speed">
                      <RadioGroupItem value="fast">Fast</RadioGroupItem>
                      <RadioGroupItem value="safe">Safe</RadioGroupItem>
                    </RadioGroup>
                    <RadioGroup orientation="horizontal" defaultValue="day" aria-label="Theme mode">
                      <RadioGroupItem value="day">Day</RadioGroupItem>
                      <RadioGroupItem value="night">Night</RadioGroupItem>
                      <RadioGroupItem value="auto">Auto</RadioGroupItem>
                    </RadioGroup>
                    <Button type="submit" variant="primary" data-testid="submit-form">
                      Submit
                    </Button>
                    {submittedEmail ? (
                      <p role="status" data-testid="form-success" className="text-sm font-medium text-(--positive)">
                        Submitted: {submittedEmail}
                      </p>
                    ) : null}
                  </Form>
                </CardContent>
              </Card>

              <div className="gap-6 flex flex-col">
                <Card>
                  <CardHeader>
                    <CardTitle>Multi-Select List</CardTitle>
                    <CardDescription>Space, Ctrl+Click, Shift+Arrow, Ctrl+A, Escape.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="max-h-72 scrollbar scrollbar-thin overflow-y-auto">
                      <MultiSelectList label="Engineering items" options={listOptions} />
                    </div>
                  </CardContent>
                </Card>

                <Accordion type="single" defaultValue="a1">
                  <AccordionItem value="a1">
                    <AccordionTrigger>What is the default border radius?</AccordionTrigger>
                    <AccordionContent>The default component radius is 12px via --radius-md.</AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="a2">
                    <AccordionTrigger>Are overlays always frosted?</AccordionTrigger>
                    <AccordionContent>Yes, all floating UI uses .frost with reduced-transparency fallback.</AccordionContent>
                  </AccordionItem>
                </Accordion>

                <Tabs defaultValue="t1">
                  <TabsList>
                    <TabsTrigger value="t1">Overview</TabsTrigger>
                    <TabsTrigger value="t2">Accessibility</TabsTrigger>
                  </TabsList>
                  <TabsContent value="t1">
                    <p className="pt-2 text-sm text-(--muted-foreground)">Overview tab content.</p>
                  </TabsContent>
                  <TabsContent value="t2">
                    <p className="pt-2 text-sm text-(--muted-foreground)">WCAG 2.1 AA tab content.</p>
                  </TabsContent>
                </Tabs>
              </div>
            </section>

            {/* DataTable with Sorting, Multi-Select, and Column Resizing */}
            <section className="gap-2 flex flex-col">
              <h2 className="text-lg font-semibold">Data Table</h2>
              <div className="max-h-96 overflow-y-auto">
                <DataTable
                  data={rows}
                  getRowId={(r) => r.id}
                  selectable
                  isLoading={tableState === "loading"}
                  error={tableState === "error" ? "Failed to load data table records" : undefined}
                  columns={[
                    { key: "name", header: "Name", label: "Name", sortable: true, width: 220, minWidth: 100, maxWidth: 420 },
                    { key: "role", header: "Role", label: "Role", sortable: true, width: 180, minWidth: 90, maxWidth: 360 },
                    { key: "score", header: "Score", label: "Score", sortable: true, numeric: true, align: "end", width: 120, minWidth: 80, maxWidth: 260 },
                  ]}
                />
              </div>
            </section>

            {/* Accessible Drag & Drop, Swipe Actions & Toast Stack */}
            <section className="gap-6 md:grid-cols-3 grid grid-cols-1">
              <DragLiftGroup data-testid="drag-section">
                <DragLift dragLabel="Alpha card" snapBack={false} data-testid="drag-card" onDropPosition={() => setDragDropCount((c) => c + 1)}>
                  <p className="text-sm font-medium">Draggable Card</p>
                  <p className="text-xs text-(--muted-foreground)">Press Space to lift, Arrows to move, Escape to cancel. Drops: {dragDropCount}</p>
                </DragLift>
                <DragLift dragLabel="Locked card" disabled data-testid="drag-card-disabled" className="mt-3">
                  <p className="text-sm font-medium">Disabled Card</p>
                </DragLift>
              </DragLiftGroup>

              <SwipeActions
                leftActions={[{ id: "archive", label: "Archive", tone: "positive", icon: <IconArchive className="size-4" />, onAction: () => setLastSwipe("archive") }]}
                rightActions={[{ id: "delete", label: "Delete", tone: "destructive", icon: <IconTrash className="size-4" />, onAction: () => setLastSwipe("delete") }]}
              >
                <div data-testid="swipe-row" className="p-4 rounded-(--radius-md) border border-(--border) bg-(--surface)">
                  <p className="text-sm font-medium">Swipeable Row</p>
                  <p className="text-xs text-(--muted-foreground)" data-testid="swipe-status">
                    Last action: {lastSwipe}
                  </p>
                </div>
              </SwipeActions>

              <ToastStack>
                <ToastStackItem>Notification 1: Build succeeded</ToastStackItem>
                <ToastStackItem>Notification 2: Audit passed</ToastStackItem>
                <ToastStackItem>Notification 3: All themes pass</ToastStackItem>
              </ToastStack>
            </section>

            {/* Intl Number Formats, Numbering Systems & 13 Calendar Systems */}
            <IntlShowcaseSection />

            {/* ISO Country Flags (278 lazy-loaded SVG flags) */}
            <section data-testid="flag-section" className="gap-3 flex flex-wrap items-center" aria-label="Country flags showcase">
              <Flag code="US" type="rectangle" size="l" data-testid="flag-us-rect" />
              <Flag code="us" type="rectangle" size="m" decorative />
              <Flag code="JP" type="square" size="l" data-testid="flag-jp-square" />
              <Flag code="de" type="circle" size="l" data-testid="flag-de-circle" />
              <Flag code="ZZ" type="rectangle" size="l" data-testid="flag-zz-missing" />
            </section>
          </main>
        </TooltipProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}

const rootEl = document.getElementById("root")
if (rootEl) {
  createRoot(rootEl).render(<HarnessApp />)
}
