import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";

interface Dental3DViewerProps {
  stlFile: File | null;
  toothFile?: File | null;
  onGeometryLoaded?: (
    geometry: THREE.BufferGeometry | null
  ) => void;
}

interface MeshInfo {
  triangles: number;
  width: number;
  height: number;
  depth: number;
}

type ViewName =
  | "perspective"
  | "front"
  | "back"
  | "left"
  | "right"
  | "top"
  | "bottom";

export default function Dental3DViewer({
  stlFile,
  onGeometryLoaded,
}: Dental3DViewerProps) {
  const containerRef =
    useRef<HTMLDivElement | null>(null);

  const sceneRef =
    useRef<THREE.Scene | null>(null);

  const cameraRef =
    useRef<THREE.PerspectiveCamera | null>(
      null
    );

  const rendererRef =
    useRef<THREE.WebGLRenderer | null>(
      null
    );

  const controlsRef =
    useRef<OrbitControls | null>(null);

  const modelRef =
    useRef<THREE.Mesh | null>(null);

  const gridRef =
    useRef<THREE.GridHelper | null>(null);

  const axesRef =
    useRef<THREE.AxesHelper | null>(null);

  const renderRef =
    useRef<(() => void) | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [meshInfo, setMeshInfo] =
    useState<MeshInfo | null>(null);

  const [showGrid, setShowGrid] =
    useState(false);

  const [showAxes, setShowAxes] =
    useState(false);

  const [wireframe, setWireframe] =
    useState(false);

  const [showInfo, setShowInfo] =
    useState(true);

  const createMaterial = (
    isWireframe = false
  ) => {
    return new THREE.MeshStandardMaterial({
      color: isWireframe
        ? 0x38bdf8
        : 0xe5e7eb,
      roughness: 0.72,
      metalness: 0,
      wireframe: isWireframe,
      side: THREE.DoubleSide,
    });
  };

  useEffect(() => {
    const container =
      containerRef.current;

    if (!container) {
      return;
    }

    while (container.firstChild) {
      container.removeChild(
        container.firstChild
      );
    }

    const scene =
      new THREE.Scene();

    scene.background =
      new THREE.Color(0x111722);

    sceneRef.current = scene;

    const width =
      Math.max(
        container.clientWidth,
        1
      );

    const height =
      Math.max(
        container.clientHeight,
        1
      );

    const camera =
      new THREE.PerspectiveCamera(
        32,
        width / height,
        0.01,
        10000
      );

    camera.position.set(
      0,
      70,
      180
    );

    cameraRef.current =
      camera;

    const renderer =
      new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference:
          "high-performance",
      });

    renderer.setPixelRatio(
      Math.min(
        window.devicePixelRatio || 1,
        2
      )
    );

    renderer.setSize(
      width,
      height,
      false
    );

    renderer.outputColorSpace =
      THREE.SRGBColorSpace;

    renderer.toneMapping =
      THREE.ACESFilmicToneMapping;

    renderer.toneMappingExposure =
      0.9;

    renderer.domElement.style.display =
      "block";

    renderer.domElement.style.width =
      "100%";

    renderer.domElement.style.height =
      "100%";

    container.appendChild(
      renderer.domElement
    );

    rendererRef.current =
      renderer;

    const controls =
      new OrbitControls(
        camera,
        renderer.domElement
      );

    controls.enableDamping =
      false;

    controls.enableRotate =
      true;

    controls.enableZoom =
      true;

    controls.enablePan =
      true;

    controls.rotateSpeed =
      0.75;

    controls.zoomSpeed =
      0.9;

    controls.panSpeed =
      0.7;

    controlsRef.current =
      controls;

    const hemisphereLight =
      new THREE.HemisphereLight(
        0xffffff,
        0x263241,
        1.35
      );

    scene.add(
      hemisphereLight
    );

    const frontLight =
      new THREE.DirectionalLight(
        0xffffff,
        2.6
      );

    frontLight.position.set(
      70,
      100,
      140
    );

    scene.add(
      frontLight
    );

    const leftLight =
      new THREE.DirectionalLight(
        0xdbeafe,
        1.1
      );

    leftLight.position.set(
      -120,
      40,
      60
    );

    scene.add(
      leftLight
    );

    const rightLight =
      new THREE.DirectionalLight(
        0xffffff,
        0.9
      );

    rightLight.position.set(
      120,
      20,
      30
    );

    scene.add(
      rightLight
    );

    const backLight =
      new THREE.DirectionalLight(
        0xbcd7ff,
        0.7
      );

    backLight.position.set(
      0,
      70,
      -120
    );

    scene.add(
      backLight
    );

    const grid =
      new THREE.GridHelper(
        200,
        20,
        0x334155,
        0x263241
      );

    grid.visible =
      false;

    scene.add(
      grid
    );

    gridRef.current =
      grid;

    const axes =
      new THREE.AxesHelper(
        35
      );

    axes.visible =
      false;

    scene.add(
      axes
    );

    axesRef.current =
      axes;

    const render = () => {
      renderer.render(
        scene,
        camera
      );
    };

    renderRef.current =
      render;

    controls.addEventListener(
      "change",
      render
    );

    const resizeObserver =
      new ResizeObserver(
        () => {
          const newWidth =
            Math.max(
              container.clientWidth,
              1
            );

          const newHeight =
            Math.max(
              container.clientHeight,
              1
            );

          camera.aspect =
            newWidth /
            newHeight;

          camera.updateProjectionMatrix();

          renderer.setSize(
            newWidth,
            newHeight,
            false
          );

          render();
        }
      );

    resizeObserver.observe(
      container
    );

    render();

    return () => {
      resizeObserver.disconnect();

      controls.removeEventListener(
        "change",
        render
      );

      controls.dispose();

      if (modelRef.current) {
        scene.remove(
          modelRef.current
        );

        modelRef.current.geometry.dispose();

        const material =
          modelRef.current.material;

        if (
          Array.isArray(
            material
          )
        ) {
          material.forEach(
            (item) =>
              item.dispose()
          );
        } else {
          material.dispose();
        }

        modelRef.current =
          null;
      }

      renderer.dispose();

      if (
        renderer.domElement
          .parentElement ===
        container
      ) {
        container.removeChild(
          renderer.domElement
        );
      }

      scene.clear();

      sceneRef.current =
        null;

      cameraRef.current =
        null;

      rendererRef.current =
        null;

      controlsRef.current =
        null;

      renderRef.current =
        null;
    };
  }, []);

  const fitModel = () => {
    const model =
      modelRef.current;

    const camera =
      cameraRef.current;

    const controls =
      controlsRef.current;

    if (
      !model ||
      !camera ||
      !controls
    ) {
      return;
    }

    const box =
      new THREE.Box3()
        .setFromObject(
          model
        );

    const size =
      new THREE.Vector3();

    const center =
      new THREE.Vector3();

    box.getSize(
      size
    );

    box.getCenter(
      center
    );

    const maxDimension =
      Math.max(
        size.x,
        size.y,
        size.z,
        1
      );

    const fov =
      THREE.MathUtils.degToRad(
        camera.fov
      );

    let distance =
      maxDimension /
      (
        2 *
        Math.tan(
          fov / 2
        )
      );

    distance *=
      1.15;

    camera.up.set(
      0,
      1,
      0
    );

    camera.position.set(
      center.x,
      center.y +
        maxDimension * 0.1,
      center.z +
        distance
    );

    camera.near =
      Math.max(
        distance / 5000,
        0.001
      );

    camera.far =
      Math.max(
        distance * 100,
        1000
      );

    camera.updateProjectionMatrix();

    controls.target.copy(
      center
    );

    camera.lookAt(
      center
    );

    controls.update();

    renderRef.current?.();
  };

  useEffect(() => {
    const scene =
      sceneRef.current;

    if (!scene) {
      return;
    }

    if (
      modelRef.current
    ) {
      scene.remove(
        modelRef.current
      );

      modelRef.current.geometry.dispose();

      const oldMaterial =
        modelRef.current.material;

      if (
        Array.isArray(
          oldMaterial
        )
      ) {
        oldMaterial.forEach(
          (item) =>
            item.dispose()
        );
      } else {
        oldMaterial.dispose();
      }

      modelRef.current =
        null;
    }

    setMeshInfo(
      null
    );

    onGeometryLoaded?.(
      null
    );

    renderRef.current?.();

    if (!stlFile) {
      return;
    }

    setLoading(
      true
    );

    let cancelled =
      false;

    const reader =
      new FileReader();

    reader.onload = (
      event
    ) => {
      if (cancelled) {
        return;
      }

      try {
        const result =
          event.target
            ?.result;

        if (
          !(
            result instanceof
            ArrayBuffer
          )
        ) {
          setLoading(
            false
          );

          return;
        }

        const loader =
          new STLLoader();

        const geometry =
          loader.parse(
            result
          );

        geometry.computeVertexNormals();

        geometry.computeBoundingBox();

        const originalBox =
          geometry.boundingBox;

        if (!originalBox) {
          geometry.dispose();

          setLoading(
            false
          );

          return;
        }

        const center =
          new THREE.Vector3();

        originalBox.getCenter(
          center
        );

        geometry.translate(
          -center.x,
          -center.y,
          -center.z
        );

        geometry.computeBoundingBox();

        geometry.computeBoundingSphere();

        if (
          modelRef.current
        ) {
          scene.remove(
            modelRef.current
          );

          modelRef.current.geometry.dispose();

          const previousMaterial =
            modelRef.current.material;

          if (
            Array.isArray(
              previousMaterial
            )
          ) {
            previousMaterial.forEach(
              (item) =>
                item.dispose()
            );
          } else {
            previousMaterial.dispose();
          }

          modelRef.current =
            null;
        }

        const material =
          createMaterial(
            false
          );

        const mesh =
          new THREE.Mesh(
            geometry,
            material
          );

        mesh.name =
          "DENTALPOS_SINGLE_ARCH";

        scene.add(
          mesh
        );

        modelRef.current =
          mesh;

        const finalBox =
          new THREE.Box3()
            .setFromObject(
              mesh
            );

        const dimensions =
          new THREE.Vector3();

        finalBox.getSize(
          dimensions
        );

        const positionAttribute =
          geometry.getAttribute(
            "position"
          );

        setMeshInfo({
          triangles:
            Math.floor(
              positionAttribute.count /
                3
            ),

          width:
            dimensions.x,

          height:
            dimensions.y,

          depth:
            dimensions.z,
        });

        /*
         * Entregamos uma cópia da geometria para
         * as ferramentas externas do DentalPos Design.
         *
         * O diagnóstico pode trabalhar nessa cópia
         * sem interferir no modelo exibido.
         */
        onGeometryLoaded?.(
          geometry.clone()
        );

        requestAnimationFrame(
          () => {
            fitModel();

            renderRef.current?.();
          }
        );

        setLoading(
          false
        );
      } catch (error) {
        console.error(
          "DentalPos STL Loader:",
          error
        );

        onGeometryLoaded?.(
          null
        );

        setLoading(
          false
        );
      }
    };

    reader.onerror =
      () => {
        if (!cancelled) {
          console.error(
            "DentalPos: erro ao ler arquivo STL."
          );

          onGeometryLoaded?.(
            null
          );

          setLoading(
            false
          );
        }
      };

    reader.readAsArrayBuffer(
      stlFile
    );

    return () => {
      cancelled =
        true;

      if (
        reader.readyState ===
        FileReader.LOADING
      ) {
        reader.abort();
      }
    };
  }, [
    stlFile,
    onGeometryLoaded,
  ]);

  const setView = (
    view: ViewName
  ) => {
    const model =
      modelRef.current;

    const camera =
      cameraRef.current;

    const controls =
      controlsRef.current;

    if (
      !model ||
      !camera ||
      !controls
    ) {
      return;
    }

    const box =
      new THREE.Box3()
        .setFromObject(
          model
        );

    const size =
      new THREE.Vector3();

    const center =
      new THREE.Vector3();

    box.getSize(
      size
    );

    box.getCenter(
      center
    );

    const maxDimension =
      Math.max(
        size.x,
        size.y,
        size.z,
        1
      );

    const distance =
      maxDimension *
      2.2;

    camera.up.set(
      0,
      1,
      0
    );

    switch (view) {
      case "top":
        camera.up.set(
          0,
          0,
          -1
        );

        camera.position.set(
          center.x,
          center.y +
            distance,
          center.z
        );

        break;

      case "bottom":
        camera.up.set(
          0,
          0,
          1
        );

        camera.position.set(
          center.x,
          center.y -
            distance,
          center.z
        );

        break;

      case "front":
        camera.position.set(
          center.x,
          center.y,
          center.z +
            distance
        );

        break;

      case "back":
        camera.position.set(
          center.x,
          center.y,
          center.z -
            distance
        );

        break;

      case "left":
        camera.position.set(
          center.x -
            distance,
          center.y,
          center.z
        );

        break;

      case "right":
        camera.position.set(
          center.x +
            distance,
          center.y,
          center.z
        );

        break;

      default:
        camera.position.set(
          center.x +
            maxDimension *
              0.7,
          center.y +
            maxDimension *
              0.65,
          center.z +
            maxDimension *
              1.7
        );

        break;
    }

    controls.target.copy(
      center
    );

    camera.lookAt(
      center
    );

    controls.update();

    renderRef.current?.();
  };

  const toggleWireframe =
    () => {
      const model =
        modelRef.current;

      if (!model) {
        return;
      }

      const next =
        !wireframe;

      setWireframe(
        next
      );

      const oldMaterial =
        model.material;

      model.material =
        createMaterial(
          next
        );

      if (
        Array.isArray(
          oldMaterial
        )
      ) {
        oldMaterial.forEach(
          (item) =>
            item.dispose()
        );
      } else {
        oldMaterial.dispose();
      }

      renderRef.current?.();
    };

  const toggleGrid =
    () => {
      const next =
        !showGrid;

      setShowGrid(
        next
      );

      if (
        gridRef.current
      ) {
        gridRef.current.visible =
          next;
      }

      renderRef.current?.();
    };

  const toggleAxes =
    () => {
      const next =
        !showAxes;

      setShowAxes(
        next
      );

      if (
        axesRef.current
      ) {
        axesRef.current.visible =
          next;
      }

      renderRef.current?.();
    };

  let archCount =
    0;

  if (
    sceneRef.current
  ) {
    sceneRef.current.traverse(
      (object) => {
        if (
          object instanceof
            THREE.Mesh &&
          object.name ===
            "DENTALPOS_SINGLE_ARCH"
        ) {
          archCount +=
            1;
        }
      }
    );
  }

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: "100%",
        overflow: "hidden",
        background: "#111722",
      }}
    >
      <div
        ref={containerRef}
        style={{
          position: "absolute",
          inset: 0,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 10,
          left: "50%",
          transform:
            "translateX(-50%)",
          zIndex: 10,
          display: "flex",
          alignItems:
            "center",
          gap: 4,
          maxWidth:
            "calc(100% - 20px)",
          padding: 5,
          overflowX: "auto",
          borderRadius: 8,
          background:
            "rgba(15,23,42,0.86)",
          border:
            "1px solid rgba(71,85,105,0.8)",
          backdropFilter:
            "blur(8px)",
        }}
      >
        <ToolButton
          label="3D"
          onClick={() =>
            setView(
              "perspective"
            )
          }
        />

        <ToolButton
          label="Sup"
          onClick={() =>
            setView("top")
          }
        />

        <ToolButton
          label="Inf"
          onClick={() =>
            setView(
              "bottom"
            )
          }
        />

        <ToolButton
          label="Frente"
          onClick={() =>
            setView(
              "front"
            )
          }
        />

        <ToolButton
          label="Trás"
          onClick={() =>
            setView(
              "back"
            )
          }
        />

        <ToolButton
          label="Dir"
          onClick={() =>
            setView(
              "right"
            )
          }
        />

        <ToolButton
          label="Esq"
          onClick={() =>
            setView(
              "left"
            )
          }
        />

        <ToolButton
          label="Ajustar"
          onClick={
            fitModel
          }
        />
      </div>

      {stlFile && (
        <div
          style={{
            position:
              "absolute",
            top: 58,
            left: 10,
            zIndex: 10,
            padding:
              "6px 9px",
            borderRadius: 7,
            background:
              "rgba(15,23,42,0.88)",
            border:
              archCount ===
              1
                ? "1px solid #22c55e"
                : "1px solid #ef4444",
            color:
              archCount ===
              1
                ? "#86efac"
                : "#fca5a5",
            fontSize: 10,
            fontWeight: 700,
          }}
        >
          Arcadas na cena:{" "}
          {archCount}
        </div>
      )}

      <div
        style={{
          position:
            "absolute",
          bottom: 10,
          left: "50%",
          transform:
            "translateX(-50%)",
          zIndex: 10,
          display: "flex",
          alignItems:
            "center",
          gap: 4,
          padding: 5,
          borderRadius: 8,
          background:
            "rgba(15,23,42,0.86)",
          border:
            "1px solid rgba(71,85,105,0.8)",
          backdropFilter:
            "blur(8px)",
        }}
      >
        <ToolButton
          label={
            wireframe
              ? "✓ Malha"
              : "Malha"
          }
          onClick={
            toggleWireframe
          }
        />

        <ToolButton
          label={
            showGrid
              ? "✓ Grade"
              : "Grade"
          }
          onClick={
            toggleGrid
          }
        />

        <ToolButton
          label={
            showAxes
              ? "✓ XYZ"
              : "XYZ"
          }
          onClick={
            toggleAxes
          }
        />

        <ToolButton
          label={
            showInfo
              ? "✓ Info"
              : "Info"
          }
          onClick={() =>
            setShowInfo(
              (value) =>
                !value
            )
          }
        />
      </div>

      {showInfo &&
        meshInfo && (
          <div
            style={{
              position:
                "absolute",
              right: 10,
              bottom: 55,
              zIndex: 10,
              padding:
                "8px 10px",
              borderRadius: 8,
              background:
                "rgba(15,23,42,0.9)",
              border:
                "1px solid #334155",
              color:
                "#cbd5e1",
              fontSize: 9,
              lineHeight:
                1.55,
            }}
          >
            <div
              style={{
                color:
                  "#38bdf8",
                fontWeight:
                  800,
                marginBottom:
                  3,
              }}
            >
              MODELO DIGITAL
            </div>

            <div>
              Triângulos:{" "}
              {meshInfo.triangles.toLocaleString(
                "pt-BR"
              )}
            </div>

            <div>
              X:{" "}
              {meshInfo.width.toFixed(
                2
              )}{" "}
              mm
            </div>

            <div>
              Y:{" "}
              {meshInfo.height.toFixed(
                2
              )}{" "}
              mm
            </div>

            <div>
              Z:{" "}
              {meshInfo.depth.toFixed(
                2
              )}{" "}
              mm
            </div>
          </div>
        )}

      {loading && (
        <div
          style={{
            position:
              "absolute",
            inset: 0,
            zIndex: 30,
            display: "flex",
            alignItems:
              "center",
            justifyContent:
              "center",
            background:
              "rgba(2,6,23,0.58)",
            color: "#ffffff",
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          Analisando STL...
        </div>
      )}
    </div>
  );
}

interface ToolButtonProps {
  label: string;
  onClick: () => void;
}

function ToolButton({
  label,
  onClick,
}: ToolButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        border:
          "1px solid #475569",
        borderRadius: 5,
        padding:
          "4px 7px",
        background:
          "rgba(15,23,42,0.92)",
        color:
          "#e2e8f0",
        cursor:
          "pointer",
        fontSize: 9,
        fontWeight: 700,
        whiteSpace:
          "nowrap",
        lineHeight: 1.2,
      }}
    >
      {label}
    </button>
  );
}