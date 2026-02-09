import { useEffect, useState } from "react";
import { clientService } from "../../services/clientService";
import { Users } from "lucide-react";
import Swal from 'sweetalert2';

// Import des sous-composants
import ClientToolbar from "./components/ClientToolbar";
import ClientTable from "./components/ClientTable";
import ClientPagination from "./components/ClientPagination";
import ClientFormModal from "./components/ClientFormModal";

const Clients = () => {
  // --- STATE ---
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [totalElements, setTotalElements] = useState(0);

  // Search & UI State
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingClient, setEditingClient] = useState(null);

  // Form State
  const [formData, setFormData] = useState({ 
    nom: "", prenom: "", email: "", telephone: "", username: "", password: "" 
  });

  // --- API CALLS ---
  const fetchClients = async (page = 0) => {
    try {
      setLoading(true);
      const data = await clientService.getAll(page, pageSize, searchTerm);
      
      let content = [];
      let total = 0;
      let pages = 0;

      if (data && data.content) {
          content = data.content;
          total = data.totalElements;
          pages = data.totalPages;
      } else if (Array.isArray(data)) {
          content = data;
          total = data.length;
          pages = 1;
      }

      setClients(content);
      setTotalPages(pages);
      setTotalElements(total);
      if(data.number !== undefined) setCurrentPage(data.number);

    } catch (error) {
      console.error("Erreur:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => { fetchClients(0); }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm, pageSize]);

  useEffect(() => {
    fetchClients(currentPage);
  }, [currentPage]);

  // --- HANDLERS ---
  const handleOpenAdd = () => {
    setEditingClient(null);
    setFormData({ nom: "", prenom: "", email: "", telephone: "", username: "", password: "" });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (client) => {
    setEditingClient(client);
    setFormData({
      nom: client.nom, prenom: client.prenom, email: client.email,
      telephone: client.telephone, username: client.username || "", password: "" 
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editingClient) {
        await clientService.update(editingClient.id, formData);
        Swal.fire({ icon: 'success', title: 'Succès', text: 'Client modifié', background: '#0f172a', color: '#fff', timer: 1500, showConfirmButton: false });
      } else {
        await clientService.create(formData);
        Swal.fire({ icon: 'success', title: 'Succès', text: 'Client créé', background: '#0f172a', color: '#fff', timer: 1500, showConfirmButton: false });
      }
      setIsModalOpen(false);
      fetchClients(currentPage);
    } catch (error) {
      const msg = error.response?.data?.message || "Opération échouée";
      Swal.fire({ icon: 'error', title: 'Erreur', text: msg, background: '#0f172a', color: '#fff' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Supprimer ?', text: "Irréversible !", icon: 'warning', showCancelButton: true,
      confirmButtonColor: '#ef4444', cancelButtonColor: '#334155', background: '#0f172a', color: '#fff'
    });
    if (result.isConfirmed) {
      try {
        await clientService.delete(id);
        fetchClients(currentPage);
        Swal.fire({ icon: 'success', title: 'Supprimé', background: '#0f172a', color: '#fff', timer: 1500, showConfirmButton: false });
      } catch (e) {
        Swal.fire({ icon: 'error', title: 'Erreur', background: '#0f172a', color: '#fff' });
      }
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      
      {/* 1. HEADER */}
      <div>
        <h2 className="text-3xl font-bold text-white flex items-center gap-2">
            <Users className="text-orange-500" size={32} /> Clients
        </h2>
        <p className="text-slate-400 mt-1">Gérez votre base de données clients</p>
      </div>

      {/* 2. TOOLBAR (Search + Add) */}
      <ClientToolbar 
        searchTerm={searchTerm} 
        onSearchChange={setSearchTerm} 
        onAddClick={handleOpenAdd} 
      />

      {/* 3. TABLE */}
      <ClientTable 
        clients={clients} 
        loading={loading} 
        onEdit={handleOpenEdit} 
        onDelete={handleDelete} 
      />

      {/* 4. PAGINATION */}
      <ClientPagination 
        currentPage={currentPage}
        totalPages={totalPages}
        totalElements={totalElements}
        onPageChange={setCurrentPage}
      />

      {/* 5. MODAL FORM */}
      <ClientFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        formData={formData}
        setFormData={setFormData}
        isEditing={!!editingClient}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};

export default Clients;