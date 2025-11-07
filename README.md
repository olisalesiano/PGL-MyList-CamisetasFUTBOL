# Manual de usuario

Esta aplicación te ayuda a guardar y organizar tu colección de camisetas de fútbol. Puedes añadir camisetas, ver sus precios y seleccionar tus favoritas.

## CÓMO USAR LA APLICACIÓN

**PARTE SUPERIOR (Header)**

Muestra el precio total de las camisetas que has seleccionado, y también cuántas tienes seleccionadas.

**PARTE CENTRAL (Body)**

Aquí ves la lista de todas tus camisetas

Si no tienes camisetas, verás un mensaje que dice: "Añade una camiseta nueva para comenzar"

**PARTE INFERIOR (Footer)**

Tiene un botón que dice "Añadir Camiseta"

**CÓMO AÑADIR UNA NUEVA CAMISETA**

Toca el botón "Añadir Camiseta" en la parte inferior de la pantalla, donde se abrirá una ventana donde debes completar esta información:

Nombre de camiseta: Escribe cómo se llama la camiseta

Selecciona la liga: Elige una liga de fútbol de la lista

Precio: Escribe cuánto cuesta la camiseta en euros

Cuando hayas completado todos los campos:

Toca "Crear" para guardar la camiseta

O toca "Cancelar" si no quieres guardarla

**QUÉ PUEDES HACER CON LAS CAMISETAS EN LA LISTA
SELECCIONAR UNA CAMISETA**

Toca el cuadradito blanco al lado de cada camiseta para marcarla como seleccionada

Cuando está seleccionada, aparece una X roja dentro del cuadradito

Puedes volver a tocarlo para quitar la selección

**ELIMINAR UNA CAMISETA**

Toca el icono de la papelera que está al lado de cada camiseta

La camiseta desaparecerá inmediatamente de tu lista

**INFORMACIÓN QUE VES DE CADA CAMISETA**
Cada camiseta en tu lista muestra:

El logo de la liga

El nombre que le pusiste

El precio en euros

Botón para eliminar (papelera)

Cuadradito para seleccionar

# Making of

Primero de todo, pensé delicadamente de que iba a tratar mi aplicación sobre listas (fútbol, más fácil no se puede), así que, fui directo a Excalidraw a hacer un pedazo de boceto de primero, como se vería la app sin ninguna camiseta puesta (el resultado final a la derecha);

# Making of

Primero de todo, pensé delicadamente de qué iba a tratar mi aplicación sobre listas (fútbol, más fácil no se puede), así que, fui directo a Excalidraw a hacer un pedazo de boceto de primero, como se vería la app sin ninguna camiseta puesta (el resultado final a la derecha);

| Boceto vacío                                         | Resultado final vacío                              |
| ---------------------------------------------------- | -------------------------------------------------- |
| ![Boceto vacío](./docs/docs-images/boceto-vacío.png) | ![Final vacío](./docs/docs-images/final-vacío.png) |

A continuación, seguí con el boceto añadiendo como quedará más o menos la lista con las camisetas añadidas;

| Boceto lista                                         | Resultado final lista                              |
| ---------------------------------------------------- | -------------------------------------------------- |
| ![Boceto lista](./docs/docs-images/boceto-lista.png) | ![Final lista](./docs/docs-images/final-lista.png) |

Y por último, el boceto de cómo quedaría el Modal;

| Boceto modal                                         | Resultado final modal                              |
| ---------------------------------------------------- | -------------------------------------------------- |
| ![Boceto modal](./docs/docs-images/boceto-modal.png) | ![Final modal](./docs/docs-images/final-modal.png) |

Con el código, empecé creando el App.tsx, donde tenía claro que no quería poner código propia de la clase, solo llamar a los componentes para que se rendericen y los estilos.

Así que seguí con el header, al que primero le puse el texto de el precio y número de camisetas seleccionadas, para tenerlo de base, luego le pondré sus funciones para que cuenten las selecciones. Apliqué sus respectivos estilos

Continué por el body, donde puse el texto que quiero que salga cuando no hay ninguna camiseta creada, más adelante le pondre un conditional rendering para que cuando se cree una camiseta (que lo detecterá cuando note que el array que almacene las camisetas se vacie), se renderice la camiseta y deje de hacerlo el texto.

Creando el footer, creé una constante con un useState de normal en falso, para que solo se muestre el modal al darle al pressable con el texto "Añadir Camiseta" (la propiedad "visible" del modal cambia a true y por eso se muestra), y ya salen los inputs en cuadros para introducir los valores

**Ahora empezaré a hablar de las funciones implementadas hasta ahora en el código;**

¡Perfecto😎! A continuación te dejo el tostón escrito, uuuff que te lo creíste profee, que yo la ia la uso puntual, no como marquitos, mira rey

Empezando con la funcionalidad del footer, creé la constante handleClear que revisa que esté todo completito, con un if precioso que si no hay nada, retorna.
Luego, una constante que crea un objeto llamado Camiseta, me trabé todo con esto pero bueno salió, y simplemente puse el id que sea la fecha actual (réstame, no use el uuid, no tengo tiempo ;( )), nombre, liga, etc.

Dentro en el código añadí los inputs y toda la paranoia, y cuando finalmente le das a crear la camiseta, comprueba que los campos estén llenos (aunque el precio sea "hola€"), y crea la camisa metiéndola en el array, limpia los inputs y cierra el modal.

Vayamos directos al body, donde empezando, la constante marcarSeleccionada, recorro todas las camisetas con map, y si encuentra la camiseta que tiene ese id, hago una copia de la misma pero cambio su propiedad (la verdad, no miré el checkable y quizá aquí el amigo de marquitos tiró del carro, pero me explicó, tranquilidad), devuelve un nuevo array con ese cambio, y setCamisetas actualiza con ese nuevo estado.

Ahora, en la constante borrarCamiseta, uso un filter para quitar del array la camiseta con el id que se pinchó (más abajo usé un onPress, y que hiciera un borrarCamiseta(item.id)), y guarda el nuevo array en "nuevas".

Ya dentro del renderizado, usé una flatlist, y el data le dice que camisetas mostrar, el keyExtractor sirve como para poner una clave única a todas, y el renderItem define como dibujarla
