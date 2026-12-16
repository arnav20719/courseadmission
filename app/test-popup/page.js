"use client";

import { useState } from "react";
import { Container, Button, Modal } from "../components/ui";

export default function TestPopup() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <Container size="narrow" className="py-20 text-center">
      <h1 className="font-[var(--font-display)] text-[28px] font-semibold text-[#011845]">
        Popup Verification
      </h1>
      <p className="mt-2 text-[14px] text-[#52525c]">
        Use this utility page to verify accessible modal rendering.
      </p>
      <Button onClick={() => setShowPopup(true)} variant="primary" className="mt-6">
        Click to Test Popup
      </Button>

      <Modal
        isOpen={showPopup}
        onClose={() => setShowPopup(false)}
        title="Popup is Working!"
        subtitle="If you see this, modal functionality works."
      >
        <Button onClick={() => setShowPopup(false)} variant="danger" fullWidth>
          Close
        </Button>
      </Modal>
    </Container>
  );
}
