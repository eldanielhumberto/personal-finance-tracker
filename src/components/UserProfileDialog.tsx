"use client"

import { LogOut, Mail } from "lucide-react"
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
      <DialogContent className="sm:max-w-100">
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
