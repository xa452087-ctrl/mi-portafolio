# 🩷 Mi Portafolio

Portafolio personal desarrollado como proyecto para presentar mis trabajos y proyectos realizados durante mi formación en análisis y desarrollo de software.

## 🚀 Versionado, Stash y Tag

### 📦 ¿Qué es git stash?

`git stash` permite guardar temporalmente los cambios que todavía no hemos realizado en un commit. Esto permite dejar el proyecto limpio y continuar trabajando en otra tarea sin perder los cambios realizados.

Para guardar cambios:

```bash
git stash
```

Para recuperar los cambios:

```bash
git stash pop
```

También podemos consultar los cambios guardados con:

```bash
git stash list
```

### 🏷️ ¿Qué es git tag?

`git tag` permite colocar una etiqueta sobre un commit específico para identificar una versión importante del proyecto.

En este proyecto se utilizó:

```bash
git tag v1.0
```

Para consultar los tags:

```bash
git tag
```

Y para subirlos a GitHub:

```bash
git push --tags
```

### ⭐ ¿Por qué esta versión merece ser v1.0?

Esta versión merece ser marcada como `v1.0` porque el portafolio ya cuenta con su estructura principal, contenido, estilos y funcionalidades necesarias para presentar el proyecto. Por esta razón, se considera una primera versión estable del portafolio.

La etiqueta `v1.0` permite identificar fácilmente esta versión y conservarla como referencia dentro del historial del proyecto.
