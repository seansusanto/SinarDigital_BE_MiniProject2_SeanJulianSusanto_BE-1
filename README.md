Model dengan relationship:
    1. User => todo list (one to many)
    2. todolist => user (many to one)

Implementasi seeder untuk mengisi database dengan minimal 20 data dummy:
    prisma/seed.js

CRUD:
    Create: membuat todo baru
    Read: menampilkan todolist berdasarkan input todo
    Update: bisa mark as done dengan strikethrough dan melakukan undo juga bisa mengganti image
    Delete:: bisa delete todo

Upload File/Image:
    bisa upload image saat input task dan update image di todolist

HTML:
    ada tombol untuk create (tambah todo) dan update (done/undo dan change image)
    ada tampilan image juga

