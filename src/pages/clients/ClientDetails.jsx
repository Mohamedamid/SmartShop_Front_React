import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { clientService } from "../../services/clientService";
import { ArrowLeft, Loader2 } from "lucide-react";
import Swal from "sweetalert2";

// Import des composants découpés
import ClientProfileCard from "./components/ClientProfileCard";
import ClientStatsGrid from "./components/ClientStatsGrid";
import ClientOrdersTable from "./components/ClientOrdersTable";

const ClientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [clientData, setClientData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const data = await clientService.getById(id); 
        setClientData(data);
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Erreur",
          text: "Client introuvable",
          background: "#0f172a",
          color: "#fff",
        });
        navigate("/clients");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="h-[50vh] flex items-center justify-center text-orange-500">
        <Loader2 className="animate-spin w-10 h-10" />
      </div>
    );
  }

  if (!clientData) return null;

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      
      {/* BOUTON RETOUR */}
      <button
        onClick={() => navigate("/clients")}
        className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-2 bg-slate-900/50 px-4 py-2 rounded-lg border border-slate-800 w-fit"
      >
        <ArrowLeft size={18} /> Retour à la liste
      </button>

      {/* 1. PROFIL CARD */}
      <ClientProfileCard client={clientData} />

      {/* 2. STATISTIQUES */}
      <ClientStatsGrid client={clientData} />

      {/* 3. HISTORIQUE COMMANDES */}
      <ClientOrdersTable orders={clientData.orders || []} />
      
    </div>
  );
};

export default ClientDetails;