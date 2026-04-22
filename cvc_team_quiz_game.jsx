import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Users, RotateCcw, Pencil, Eye, EyeOff, Plus, Minus, CheckCircle2, HelpCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

const defaultItems = [
  {
    id: 1,
    question: "What is this?",
    prompt: "A cat is on the mat.",
    answer: "cat, mat",
    imageHint: "🐱",
  },
  {
    id: 2,
    question: "Who is in the sentence?",
    prompt: "A dog can run.",
    answer: "dog",
    imageHint: "🐶",
  },
  {
    id: 3,
    question: "What did Ben sit on?",
    prompt: "Ben sat on a log.",
    answer: "log",
    imageHint: "🪵",
  },
  {
    id: 4,
    question: "What is in the box?",
    prompt: "A red pen is in the box.",
    answer: "pen",
    imageHint: "🖊️",
  },
  {
    id: 5,
    question: "What can hop?",
    prompt: "The big frog can hop.",
    answer: "frog",
    imageHint: "🐸",
  },
  {
    id: 6,
    question: "What did Sam hit?",
    prompt: "Sam hit the tin.",
    answer: "tin",
    imageHint: "🥫",
  },
  {
    id: 7,
    question: "What is on the bed?",
    prompt: "A hen is on the bed.",
    answer: "hen, bed",
    imageHint: "🐔",
  },
  {
    id: 8,
    question: "What did Tim dig?",
    prompt: "Tim dug a pit.",
    answer: "pit",
    imageHint: "🕳️",
  },
  {
    id: 9,
    question: "What do they do?",
    prompt: "The men tug the log.",
    answer: "tug",
    imageHint: "🤼‍♂️",
  },
  {
    id: 10,
    question: "What is in the cup?",
    prompt: "The cup has jam.",
    answer: "jam",
    imageHint: "🍓",
  },
  {
    id: 11,
    question: "What did Kim fix?",
    prompt: "Kim fixed the van.",
    answer: "van",
    imageHint: "🚐",
  },
  {
    id: 12,
    question: "What did Dad pack?",
    prompt: "Dad packed the bag.",
    answer: "bag",
    imageHint: "👜",
  },
  {
    id: 13,
    question: "What is the weather like?",
    prompt: "The sun is hot.",
    answer: "hot",
    imageHint: "☀️",
  },
  {
    id: 14,
    question: "What did the kid use?",
    prompt: "The kid had a map.",
    answer: "map",
    imageHint: "🗺️",
  },
  {
    id: 15,
    question: "What did the fox sit on?",
    prompt: "The fox sat on a rug.",
    answer: "rug",
    imageHint: "🦊",
  },
  {
    id: 16,
    question: "What was wet?",
    prompt: "The wet sock is in the tub.",
    answer: "sock",
    imageHint: "🧦",
  },
  {
    id: 17,
    question: "What did Meg pet?",
    prompt: "Meg pet the pup.",
    answer: "pup",
    imageHint: "🐕",
  },
  {
    id: 18,
    question: "What can the bat do?",
    prompt: "The bat can zip.",
    answer: "zip",
    imageHint: "🦇",
  },
  {
    id: 19,
    question: "What is in the pot?",
    prompt: "A yam is in the pot.",
    answer: "yam",
    imageHint: "🍠",
  },
  {
    id: 20,
    question: "What did Tom see?",
    prompt: "Tom saw a red bus.",
    answer: "bus",
    imageHint: "🚌",
  },
];

const starterTeams = [
  { id: 1, name: "Team 1", score: 0 },
  { id: 2, name: "Team 2", score: 0 },
];

function cloneItems(items) {
  return items.map((item, index) => ({ ...item, id: index + 1 }));
}

function TeamScoreboard({ teams, activeTeamId, setActiveTeamId, changeScore }) {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {teams.map((team) => {
        const active = team.id === activeTeamId;
        return (
          <motion.div key={team.id} whileHover={{ y: -2 }}>
            <Card className={`rounded-2xl border-2 ${active ? "border-black" : "border-transparent"}`}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <button
                      className="text-left"
                      onClick={() => setActiveTeamId(team.id)}
                    >
                      <div className="text-lg font-bold">{team.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {active ? "Active team" : "Tap to make active"}
                      </div>
                    </button>
                  </div>
                  <Badge variant="secondary" className="text-base px-3 py-1 rounded-full">
                    {team.score} pts
                  </Badge>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button className="flex-1 rounded-2xl" onClick={() => changeScore(team.id, 1)}>
                    <Plus className="mr-2 h-4 w-4" /> Add
                  </Button>
                  <Button variant="outline" className="flex-1 rounded-2xl" onClick={() => changeScore(team.id, -1)}>
                    <Minus className="mr-2 h-4 w-4" /> Minus
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}

function ItemEditor({ items, setItems }) {
  const updateItem = (id, field, value) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const addItem = () => {
    setItems((current) => [
      ...current,
      {
        id: current.length + 1,
        question: "What is this?",
        prompt: "A cat is on the mat.",
        answer: "cat",
        imageHint: "⭐",
      },
    ]);
  };

  const removeItem = (id) => {
    setItems((current) => {
      if (current.length <= 1) return current;
      return cloneItems(current.filter((item) => item.id !== id));
    });
  };

  const loadDefaults = () => setItems(cloneItems(defaultItems));

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle className="text-xl">Edit CVC Questions</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Change the short question, sentence prompt, answer, or hint. Keep 20 items or add more.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-2xl" onClick={loadDefaults}>Reset to default set</Button>
            <Button className="rounded-2xl" onClick={addItem}>Add item</Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="rounded-2xl border p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="font-semibold">Item {item.id}</div>
              <Button variant="ghost" className="rounded-xl" onClick={() => removeItem(item.id)}>
                Remove
              </Button>
            </div>
            <div className="grid gap-3 lg:grid-cols-2">
              <div className="space-y-2">
                <Label>Short Question</Label>
                <Input
                  value={item.question}
                  onChange={(e) => updateItem(item.id, "question", e.target.value)}
                  placeholder="What is this?"
                />
              </div>
              <div className="space-y-2">
                <Label>Hint Emoji / Picture Cue</Label>
                <Input
                  value={item.imageHint}
                  onChange={(e) => updateItem(item.id, "imageHint", e.target.value)}
                  placeholder="🐱"
                />
              </div>
              <div className="space-y-2 lg:col-span-2">
                <Label>Sentence Prompt</Label>
                <Textarea
                  value={item.prompt}
                  onChange={(e) => updateItem(item.id, "prompt", e.target.value)}
                  placeholder="A cat is on the mat."
                />
              </div>
              <div className="space-y-2 lg:col-span-2">
                <Label>Answer</Label>
                <Input
                  value={item.answer}
                  onChange={(e) => updateItem(item.id, "answer", e.target.value)}
                  placeholder="cat"
                />
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function TeamEditor({ teams, setTeams }) {
  const updateTeam = (id, name) => {
    setTeams((current) => current.map((team) => (team.id === id ? { ...team, name } : team)));
  };

  const addTeam = () => {
    setTeams((current) => [
      ...current,
      { id: Date.now(), name: `Team ${current.length + 1}`, score: 0 },
    ]);
  };

  const removeTeam = (id) => {
    setTeams((current) => {
      if (current.length <= 2) return current;
      return current.filter((team) => team.id !== id);
    });
  };

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <div>
            <CardTitle className="text-xl">Teams</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Start with 2 teams and add more if needed.
            </p>
          </div>
          <Button className="rounded-2xl" onClick={addTeam}>Add team</Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {teams.map((team, index) => (
          <div key={team.id} className="flex items-center gap-3 rounded-2xl border p-3">
            <Badge variant="secondary" className="rounded-full px-3 py-1">{index + 1}</Badge>
            <Input value={team.name} onChange={(e) => updateTeam(team.id, e.target.value)} />
            <Button variant="ghost" className="rounded-xl" onClick={() => removeTeam(team.id)}>
              Remove
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default function CVCTeamQuizGame() {
  const [items, setItems] = useState(cloneItems(defaultItems));
  const [teams, setTeams] = useState(starterTeams);
  const [activeTeamId, setActiveTeamId] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [usedItems, setUsedItems] = useState([]);
  const [pointsPerQuestion, setPointsPerQuestion] = useState(1);

  const sortedTeams = useMemo(() => [...teams].sort((a, b) => b.score - a.score), [teams]);
  const winner = sortedTeams[0];

  const openItem = (item) => {
    setSelectedItem(item);
    setShowAnswer(false);
  };

  const markUsed = (id) => {
    setUsedItems((current) => (current.includes(id) ? current : [...current, id]));
  };

  const resetGame = () => {
    setTeams((current) => current.map((team) => ({ ...team, score: 0 })));
    setUsedItems([]);
    setSelectedItem(null);
    setShowAnswer(false);
  };

  const changeScore = (teamId, delta) => {
    setTeams((current) =>
      current.map((team) =>
        team.id === teamId ? { ...team, score: Math.max(0, team.score + delta) } : team
      )
    );
  };

  const awardPointsToActiveTeam = () => {
    if (!selectedItem) return;
    changeScore(activeTeamId, pointsPerQuestion);
    markUsed(selectedItem.id);
  };

  const itemCountText = `${items.length} item${items.length === 1 ? "" : "s"}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/40 p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="rounded-[28px] shadow-sm">
              <CardContent className="p-6 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <HelpCircle className="h-4 w-4" /> CVC sentence practice game
                    </div>
                    <h1 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
                      Team Challenge: CVC Sentences
                    </h1>
                    <p className="mt-2 max-w-2xl text-sm md:text-base text-muted-foreground">
                      Open a question card, ask the short question, let teams answer, reveal the sentence and answer,
                      then award points. Everything below is editable for your own class.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="rounded-full px-4 py-2 text-sm">{itemCountText}</Badge>
                    <Badge variant="secondary" className="rounded-full px-4 py-2 text-sm">
                      {teams.length} teams
                    </Badge>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button className="rounded-2xl" onClick={resetGame}>
                    <RotateCcw className="mr-2 h-4 w-4" /> Reset scores
                  </Button>
                  <div className="flex items-center gap-2 rounded-2xl border px-3 py-2">
                    <Label className="text-sm">Points per item</Label>
                    <Input
                      className="w-20"
                      type="number"
                      min={1}
                      value={pointsPerQuestion}
                      onChange={(e) => setPointsPerQuestion(Math.max(1, Number(e.target.value) || 1))}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
            <Card className="rounded-[28px] shadow-sm h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Trophy className="h-5 w-5" /> Leaderboard
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {sortedTeams.map((team, index) => (
                  <div key={team.id} className="flex items-center justify-between rounded-2xl border p-3">
                    <div className="flex items-center gap-3">
                      <Badge variant={index === 0 ? "default" : "secondary"} className="rounded-full px-3 py-1">
                        #{index + 1}
                      </Badge>
                      <div>
                        <div className="font-semibold">{team.name}</div>
                        <div className="text-xs text-muted-foreground">{team.id === activeTeamId ? "Active team" : "Waiting"}</div>
                      </div>
                    </div>
                    <div className="text-lg font-black">{team.score}</div>
                  </div>
                ))}
                <div className="rounded-2xl bg-muted/70 p-3 text-sm">
                  Current leader: <span className="font-bold">{winner?.name}</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <TeamScoreboard
          teams={teams}
          activeTeamId={activeTeamId}
          setActiveTeamId={setActiveTeamId}
          changeScore={changeScore}
        />

        <Card className="rounded-[28px] shadow-sm">
          <CardHeader>
            <CardTitle className="text-2xl">Question Board</CardTitle>
            <p className="text-sm text-muted-foreground">
              Tap any item number to open it. Used items are marked so teams cannot repeat them.
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-5 lg:grid-cols-10">
              {items.map((item) => {
                const used = usedItems.includes(item.id);
                return (
                  <motion.button
                    key={item.id}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => openItem(item)}
                    className={`aspect-square rounded-3xl border text-xl font-black shadow-sm transition ${
                      used ? "bg-muted text-muted-foreground" : "bg-background"
                    }`}
                  >
                    <div className="flex h-full flex-col items-center justify-center gap-1">
                      <span>{item.id}</span>
                      {used ? <CheckCircle2 className="h-5 w-5" /> : <Pencil className="h-5 w-5 opacity-40" />}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="edit-items" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2 rounded-2xl">
            <TabsTrigger value="edit-items" className="rounded-2xl">Edit Items</TabsTrigger>
            <TabsTrigger value="edit-teams" className="rounded-2xl">Edit Teams</TabsTrigger>
          </TabsList>
          <TabsContent value="edit-items">
            <ItemEditor items={items} setItems={setItems} />
          </TabsContent>
          <TabsContent value="edit-teams">
            <TeamEditor teams={teams} setTeams={setTeams} />
          </TabsContent>
        </Tabs>

        <Card className="rounded-[28px] shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Users className="h-5 w-5" /> How to play
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-4">
            {[
              "Choose the active team or rotate teams each turn.",
              "Open a numbered card and read the short question aloud.",
              "Let students answer, then reveal the sentence and final answer.",
              "Award points and mark the item as used. Highest score wins.",
            ].map((step, index) => (
              <div key={index} className="rounded-2xl border p-4 text-sm leading-6">
                <div className="mb-2 font-bold">Step {index + 1}</div>
                {step}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Dialog open={!!selectedItem} onOpenChange={(open) => !open && setSelectedItem(null)}>
        <DialogContent className="max-w-2xl rounded-[28px] p-0 overflow-hidden">
          {selectedItem && (
            <div>
              <div className="border-b p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Item {selectedItem.id}</div>
                    <DialogHeader>
                      <DialogTitle className="mt-1 text-2xl font-black">
                        {selectedItem.question}
                      </DialogTitle>
                    </DialogHeader>
                  </div>
                  <div className="text-5xl">{selectedItem.imageHint}</div>
                </div>
              </div>

              <div className="space-y-5 p-6">
                <div className="rounded-3xl bg-muted/70 p-5">
                  <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Sentence prompt
                  </div>
                  <div className="mt-2 text-2xl font-semibold leading-relaxed">
                    {selectedItem.prompt}
                  </div>
                </div>

                <div className="rounded-3xl border p-5">
                  <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Answer
                  </div>
                  <div className="mt-2 text-2xl font-black">
                    {showAnswer ? selectedItem.answer : "•••••"}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button className="rounded-2xl" onClick={() => setShowAnswer((s) => !s)}>
                    {showAnswer ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
                    {showAnswer ? "Hide answer" : "Reveal answer"}
                  </Button>
                  <Button className="rounded-2xl" variant="outline" onClick={awardPointsToActiveTeam}>
                    Award {pointsPerQuestion} point{pointsPerQuestion > 1 ? "s" : ""} to active team
                  </Button>
                  <Button className="rounded-2xl" variant="outline" onClick={() => markUsed(selectedItem.id)}>
                    Mark as used
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
