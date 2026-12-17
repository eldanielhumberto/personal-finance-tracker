import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Plus } from "lucide-react";
import { useState } from "react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
}
  from "@/components/ui/dialog";


export default function AddTransactionDialog() {
  const [open, setOpen] = useState(false)

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o)
      }}
    >
      <DialogTrigger render={<Button />}>
        <Plus data-icon="inline-start" aria-hidden="true" />
        Add Transaction
      </DialogTrigger>
      <DialogContent className="gap-5 rounded-lg p-6 ring-border sm:max-w-md">
        <DialogHeader>
          <DialogTitle>New transaction</DialogTitle>
          <DialogDescription>Log an income or expense for this month.</DialogDescription>
        </DialogHeader>
        <form noValidate className="flex flex-col gap-4">
          <div role="radiogroup" aria-label="Transaction type" className="grid grid-cols-2 rounded-md bg-muted p-0.5">
            {(['expense', 'income'] as const).map((t) => (
              <button
                key={t}
                type="button"
                role="radio"
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" name="amount" type="number" inputMode="decimal" min="0" step="0.01" placeholder="0.00" className="h-9 font-mono tabular-nums" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" name="date" type="date" className="h-9" />
            </div>
          </div>

          {/*   <Label id="category-label">Category</Label> */}
          {/*   <Select value={category} onValueChange={(v) => setCategory(v as Category | null)}> */}
          {/*     <SelectTrigger className="h-9 w-full" aria-labelledby="category-label"> */}
          {/*       <SelectValue placeholder="Select a category" /> */}
          {/*     </SelectTrigger> */}
          {/*     <SelectContent> */}
          {/*       {categories.map((c) => ( */}
          {/*         <SelectItem key={c} value={c}>{c}</SelectItem> */}
          {/*       ))} */}
          {/*     </SelectContent> */}
          {/*   </Select> */}
          {/* </div> */}

          <div className="flex flex-col gap-2">
            <Label htmlFor="description">Description</Label>
            <Input id="description" name="description" maxLength={80} placeholder="e.g. Whole Foods Market" className="h-9" />
          </div>

          {/* {error && ( */}
          {/*   <p role="alert" className="text-xs text-destructive">{error}</p> */}
          {/* )} */}
          {/**/}

          <DialogFooter className="mx-0 mb-0 border-0 bg-transparent p-0 pt-2">
            <DialogClose render={<Button variant="outline" type="button" />}>Cancel</DialogClose>
            <Button type="submit">Save transaction</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>

  )
}

