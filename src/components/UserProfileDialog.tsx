"use client"

import { LogOut, Mail, Pencil, Plus, Trash2 } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useUser } from "@/hooks/useUser"

export function UserProfileDialog() {
  const { user, loading } = useUser();
  // Genera las iniciales en caso de que no haya imagen de perfil
  const initials = user?.user_metadata.full_name
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  return (
    <Dialog>
      {/* Elemento que abre el diálogo */}
      <DialogTrigger render={<Button variant="ghost" className="text-left w-full hover:opacity-90 hover:bg-gray-100 hover:cursor-pointer p-4 py-8" />}>
        <Avatar className="size-7">
          {user?.user_metadata.avatar_url ? <AvatarImage src={user.user_metadata.avatar_url} /> :
            <AvatarFallback className="text-xs">{user?.user_metadata.full_name.at()}</AvatarFallback>
          }
        </Avatar>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-medium">{user?.user_metadata.full_name}</span>
          <span className="truncate text-xs text-muted-foreground">{user?.email}</span>
        </div>
      </DialogTrigger>

      {/* Contenido del modal */}
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-100">
        {loading || user === null ? 'Loading' : (
          <>
            <DialogHeader>
              <DialogTitle>Información de la cuenta</DialogTitle>
              <DialogDescription>
                Detalles actuales de tu sesión iniciada.
              </DialogDescription>
            </DialogHeader>

            {/* Cuerpo: Datos del usuario */}
            <div className="flex flex-col items-center gap-4 py-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={user.user_metadata.avatar_url} alt={user.user_metadata.full_name} />
                <AvatarFallback className="text-lg">{initials}</AvatarFallback>
              </Avatar>

              <div className="space-y-1 text-center">
                <h3 className="text-lg font-semibold leading-none">{user.user_metadata.full_name}</h3>
                <div className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
                  <Mail className="h-3.5 w-3.5" />
                  <span>{user.email}</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <section className="space-y-3">
                <div>
                  <h3 className="text-sm font-semibold">Edit monthly budget</h3>
                  <p className="text-xs text-muted-foreground">Set your total spending limit for each month.</p>
                </div>
                <div className="flex gap-2">
                  <label htmlFor="monthly-budget" className="sr-only">Monthly budget amount</label>
                  <div className="flex flex-1 items-center rounded-md border border-input px-3">
                    <span className="text-sm text-muted-foreground">$</span>
                    <input
                      id="monthly-budget"
                      type="number"
                      min="0"
                      step="0.01"
                      defaultValue="3600"
                      className="h-9 w-full bg-transparent px-2 text-sm outline-none"
                    />
                  </div>
                  <Button type="button" size="sm">Save</Button>
                </div>
              </section>

              <section className="space-y-3">
                <div>
                  <h3 className="text-sm font-semibold">Manage categories</h3>
                  <p className="text-xs text-muted-foreground">Add, edit, or remove your spending categories.</p>
                </div>
                <ul className="divide-y rounded-md border">
                  {["Housing", "Groceries", "Dining", "Transport"].map((category) => (
                    <li key={category} className="flex items-center justify-between gap-3 px-3 py-2">
                      <span className="text-sm">{category}</span>
                      <div className="flex gap-1">
                        <Button type="button" variant="ghost" size="icon" aria-label={`Edit ${category}`}>
                          <Pencil className="size-4" />
                        </Button>
                        <Button type="button" variant="ghost" size="icon" aria-label={`Delete ${category}`}>
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="flex gap-2">
                  <label htmlFor="new-category" className="sr-only">New category name</label>
                  <input
                    id="new-category"
                    type="text"
                    placeholder="New category name"
                    className="h-9 min-w-0 flex-1 rounded-md border border-input bg-transparent px-3 text-sm outline-none"
                  />
                  <Button type="button" variant="outline" size="sm">
                    <Plus className="size-4" />
                    Add
                  </Button>
                </div>
              </section>
            </div>

            {/* Pie del modal: Acción de cerrar sesión */}
            <DialogFooter className="sm:justify-end">
              <Button
                variant="destructive"
                className="w-full gap-2 sm:w-auto"
              >
                <LogOut className="h-4 w-4" />
                Cerrar sesión
              </Button>
            </DialogFooter>
          </>
        )}

      </DialogContent>
    </Dialog>
  )
}
