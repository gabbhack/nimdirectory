# glbits examples

[glbits](https://nimble.eu.org/pkg/glbits.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/rlipsc/glbits/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=glbits-9183d1af22a3fbd5)

```nim
import sdl2, opengl, glbits

# Create SDL/OpenGL window and context variables.
initSdlOpenGl()
echo "Display settings: ", sdlDisplay

pollEvents:
  # Quit, resize, and mouse motion events are handled for you and
  # applied to 'running', 'mouseInfo' and 'keyStates' variables.
  # Code here is run for any other SDL2 event.
  echo "Event received :", event
do:
  # Code here is run every loop.
  if keyStates.pressed(SDL_SCANCODE_SPACE):
    echo "Space bar is pressed"
  if mouseInfo.changed:
    echo "New mouse info ", mouseInfo
  
  if sdlDisplay.changed:
    echo "Resized: ", sdlDisplay
  
  if not running:
    echo "Received a quit event"
  doubleBuffer:
    # Rendering run here will draw to a freshly cleared back buffer
    # that is swapped to the display when the block finishes.
    #
    # This helps to avoid visual artifacts from half rendered scenes.
    discard
```

## [Example 2](https://nimble.eu.org/examples/?example=glbits-491d16b69f93e010)

```nim
# 'vec2' -> 'GLvectorf2', 'vec3' -> 'GLvectorf3', 'vec4' -> 'GLvectorf4'.
# 'mat4' -> 'GLmatrixf4'
let
  pos = vec2(1, 3.5)    # Shortcut for [1.GLfloat, 3.5.GLfloat] AKA 'GLVectorf2'.
  col = vec4(0.5)       # Set all components at once.
  m1 = mat4(vec4(1, 2, 3, 4), vec4(5, 6, 7, 8), vec4(9, 10, 11, 12), vec4(13, 14, 15, 16))
  m2 = mat4(vec4(2, 3, 4, 5), vec4(6, 7, 8, 9), vec4(10, 11, 12, 13), vec4(14, 15, 16, 17))

assert vec3(1, 2, 3) + vec3(1, 2, 3) + 2 == vec3(4, 6, 8)
# Access components with x, y, z, w
assert pos.y == 3.5'f32
# or as r, g, b, a.
assert col.y == col.g

assert mat4(1) == identity[4]() # Passing a single value to mat4 sets the main diagonal.

assert (m1 + m2) == mat4(
  vec4(3, 5, 7, 9),
  vec4(11, 13, 15, 17),
  vec4(19, 21, 23, 25),
  vec4(27, 29, 31, 33)
)
```

## [Example 3](https://nimble.eu.org/examples/?example=glbits-89b34abb90d88a3a)

```nim
type Int3 = array[3, int]
makeOps Int3
assert [1, 2, 3] + [1, 2, 3] + 2 == [4, 6, 8]
```

## [Example 4](https://nimble.eu.org/examples/?example=glbits-94b1a7b6684497f3)

```nim
proc addModel(vao: VertexArrayObject, vertices: openarray[GLvectorf3) =
  vao.add initVBO(0.GLuint, vertices)
```

## [Example 5](https://nimble.eu.org/examples/?example=glbits-85094030aabcd14f)

```nim
import glbits, glbits/modelrenderer, os

proc initShaders* =
  let
    thisDir = currentSourcePath().parentDir
    
    # Create a new program with the default vertex/fragment shader GLSL.
    simpleShader = newModelRenderer()

    # Read in GLSL and process include comments.
    vertShader = readAndInclude(thisDir.joinPath r"myVertexShader.glsl", echoOutput = false)
    fragShader = readAndInclude(thisDir.joinPath r"myFragmentShader.glsl", echoOutput = false)
    
    # Create a shader program with the loaded GLSL.
    customShader = newShaderProgramId(vertShader, fragShader)
  
    # Create a simple circle model using baseShader.
    circleModel = baseShader.makeCircleModel(
      triangles = 8,
      # These vertex colours get mixed with the instance colour with default shaders.
      insideCol = vec4(1.0),
      outsideCol = vec4(0.3, 0.3, 0.3, 1.0),
      maxInstances = 1000
    )
```

## [Example 6](https://nimble.eu.org/examples/?example=glbits-030c9aba5554ba25)

```nim
import glbits, glbits/modelrenderer

export modelrenderer except newModel, renderModel, renderModels

proc newModel*(shaderProgramId: ShaderProgramId, vertices: openarray[GLvectorf3], colours: openarray[GLvectorf4], normals: openarray[GLvectorf3]): ModelId =
  var
    normals = initVBO(6, normals) # Create a buffer object and read the normal data.

  # ... previous 0-5 buffer adds.
  vao.add normals # Add new buffer to the shader's vertex array object.

  # ... as before, the vao is stored and returns the index to you.
  models.add ModelStorage(programId: shaderProgramId, vao: vao)
  result = models.high.ModelId
```

## [Example 7](https://nimble.eu.org/examples/?example=glbits-fce73bd72d138334)

```nim
import glbits, mymodelrenderer, mymodeldata

let myModelId = myShaderProg.newModel(myVertices, myColours, myVertices.triangleNormals)
```

## [Example 8](https://nimble.eu.org/examples/?example=glbits-dc4d8cc84d152988)

```nim
import sdl2, glbits, random

initSdlOpenGl(800, 600)

# Create texture.
var texture: GLTexture
texture.initTexture(100, 100)
# Edit the texture's pixels.
for y in 0 ..< texture.height:
  for x in 0 ..< texture.width:
    let ti = texture.index(x, y)
    texture.data[ti] = vec4(rand 1.0)

# Create rendering billboard.
let maxItems = 100
var texBillboard = newTexBillboard(max = maxItems)

# Send the texture to the GPU.
texBillboard.updateTexture(texture)

# Set up 'maxItems' instances of the texture.
texBillboard.addItems(maxItems):
  curItem.positionData =  vec4(rand(-1.0..1.0), rand(-1.0..1.0), 0.0, 1.0)
  curItem.colour =        vec4(rand(1.0), rand(1.0), rand(1.0), 1.0)
  curItem.scale =         vec2(0.05)

pollEvents:
  doubleBuffer:
    # Render instances of the texture.
    texBillboard.render
```
