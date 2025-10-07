import { ConfirmDialog } from "@/components/resuable/confirm-dialog";
import PermissionsGuard from "@/components/resuable/permission-guard";
import { Button } from "@/components/ui/button";
import { Permissions } from "@/constant";
import { useAuthContext } from "@/context/auth-provider";
import useConfirmDialog from "@/hooks/use-confirm-dialog";
import { toast } from "@/hooks/use-toast";
import { deleteWorkspaceMutationFn } from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader } from "lucide-react";
import { useNavigate } from "react-router-dom";

const DeleteWorkspaceCard = () => {
  const { open, onOpenDialog, onCloseDialog } = useConfirmDialog();

  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const {workspace} = useAuthContext()

  const {mutate, isPending} = useMutation({
    mutationFn: deleteWorkspaceMutationFn,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["userWorkspaces"] })
      navigate(`/workspace/${data.currentWorkspace}`)
      setTimeout(() => {
        onCloseDialog()
      }, 1000)
      toast({
        title: "Success",
        description: "Workspace deleted successfully",
        variant: "success",
      })
    },
    onError: (error) => {
      console.log("error:",error)
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      })
    }
  })


  const handleConfirm = () => {
    if (!workspace?._id) return;
    if(isPending) return;
    mutate(workspace._id);
  };
  return (
    <PermissionsGuard requiredPermission={Permissions.DELETE_WORKSPACE}>
      <div className="w-full">
        <div className="mb-5 border-b">
          <h1
            className="text-[17px] tracking-[-0.16px] dark:text-[#fcfdffef] font-semibold mb-1.5
           text-center sm:text-left"
          >
            Delete Workspace
          </h1>
        </div>

        <div className="flex flex-col items-start justify-between py-0">
          <div className="flex-1 mb-2">
            <p>
              Deleting a workspace is a permanent action and cannot be undone.
              Once you delete a workspace, all its associated data, including
              projects, tasks, and member roles, will be permanently removed.
              Please proceed with caution and ensure this action is intentional.
            </p>
          </div>
          <Button
            className="shrink-0 flex place-self-end h-[40px]"
            variant="destructive"
            onClick={onOpenDialog}
            disabled={isPending}
          >
            {isPending ? <Loader className="animate-spin" /> : "Delete Workspace"}
          </Button>
        </div>
      </div>

      <ConfirmDialog
        isOpen={open}
        isLoading={isPending}
        onClose={onCloseDialog}
        onConfirm={handleConfirm}
        title={`Delete  Test co Workspace`}
        description={`Are you sure you want to delete? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
      />
    </PermissionsGuard>
  );
};

export default DeleteWorkspaceCard;
