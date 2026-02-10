type ToggleSwitchProps = {
    isOn: boolean;
    onToggle: () => void;
};

export default function ToggleSwitch({ isOn, onToggle }: ToggleSwitchProps) {
    return (
        <button onClick={onToggle}>
            {isOn ? "Dark ✅" : "Light ❌"}
        </button>
    );
}
